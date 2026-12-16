import type { NotificationEventKey, NotificationLog, Order } from '@/types';
import {
  buildBrandedHtmlEmail,
  buildOrderVars,
  DEFAULT_NOTIFICATION_TEMPLATES,
  renderTemplateString,
} from './notifications';
import { dbGetNotificationTemplates, dbLogNotification } from './pg';

async function postWebhook(url: string, apiKey: string, body: Record<string, unknown>): Promise<string> {
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 5000);
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body), signal: controller.signal });
    clearTimeout(t);
    return r.ok ? 'Sent (Live Gateway)' : `Gateway Error (${r.status})`;
  } catch (e) {
    return `Failed: ${e instanceof Error ? e.message : 'Network error'}`;
  }
}

export async function triggerNotification(params: {
  eventKey: NotificationEventKey;
  phone?: string;
  email?: string;
  orderRef?: string;
  vars: Record<string, string>;
  channels?: ('EMAIL' | 'WHATSAPP' | 'SMS')[];
}): Promise<NotificationLog[]> {
  const templates = await dbGetNotificationTemplates();
  const tpl =
    templates.find(t => t.eventKey === params.eventKey) ||
    DEFAULT_NOTIFICATION_TEMPLATES.find(t => t.eventKey === params.eventKey);
  if (!tpl || !tpl.enabled) return [];

  const channels = params.channels || ['EMAIL', 'WHATSAPP', 'SMS'];
  const logs: NotificationLog[] = [];

  // 1. WhatsApp (WATI API or Generic Webhook)
  if (channels.includes('WHATSAPP') && params.phone) {
    const waMsg = renderTemplateString(tpl.whatsappText, params.vars);
    const watiEndpoint = (process.env.WATI_API_ENDPOINT || '').trim().replace(/\/+$/, '');
    const watiToken = (process.env.WATI_API_TOKEN || '').trim();
    const waUrl = (process.env.WHATSAPP_API_URL || '').trim();
    let status = 'Formatted & Logged (Sandbox)';
    if (watiEndpoint && watiToken) {
      const tplName = (process.env.WATI_OTP_TEMPLATE || 'gnx_otp_login').trim();
      const targetUrl =
        params.eventKey === 'otp_login'
          ? `${watiEndpoint}/api/v1/sendTemplateMessage?whatsappNumber=91${params.phone}`
          : `${watiEndpoint}/api/v1/sendSessionMessage/91${params.phone}`;
      const body =
        params.eventKey === 'otp_login'
          ? {
              template_name: tplName,
              broadcast_name: 'gnx_otp',
              parameters: [{ name: '1', value: params.vars.otp || '' }],
            }
          : { messageText: waMsg };
      status = await postWebhook(targetUrl, watiToken, body);
    } else if (waUrl) {
      status = await postWebhook(waUrl, process.env.WHATSAPP_API_KEY || '', {
        phone: `91${params.phone}`,
        event: params.eventKey,
        message: waMsg,
      });
    }
    logs.push(await dbLogNotification({
      eventKey: params.eventKey,
      channel: 'WHATSAPP',
      recipient: `+91 ${params.phone}`,
      orderRef: params.orderRef || '',
      subject: tpl.label,
      message: waMsg,
      status,
    }));
  }

  // 2. SMS (TRAI DLT Ready)
  if (channels.includes('SMS') && params.phone) {
    const smsMsg = renderTemplateString(tpl.smsText, params.vars);
    const smsUrl = (process.env.SMS_API_URL || '').trim();
    const status = smsUrl
      ? await postWebhook(smsUrl, process.env.SMS_API_KEY || '', {
          phone: `91${params.phone}`,
          senderId: process.env.SMS_DLT_SENDER_ID || 'GNXBIO',
          dltTemplateId: tpl.dltTemplateId,
          message: smsMsg,
        })
      : `Formatted & Logged (DLT: ${tpl.dltTemplateId || 'Pending'})`;
    logs.push(await dbLogNotification({
      eventKey: params.eventKey,
      channel: 'SMS',
      recipient: `+91 ${params.phone}`,
      orderRef: params.orderRef || '',
      subject: `DLT ${tpl.dltTemplateId}`,
      message: smsMsg,
      status,
    }));
  }

  // 3. Branded HTML Email
  if (channels.includes('EMAIL') && params.email) {
    const subject = renderTemplateString(tpl.emailSubject, params.vars);
    const plainBody = renderTemplateString(tpl.emailBody, params.vars);
    const html = buildBrandedHtmlEmail(subject, plainBody, params.vars);
    const emailUrl = (process.env.EMAIL_WEBHOOK_URL || '').trim();
    const status = emailUrl
      ? await postWebhook(emailUrl, process.env.EMAIL_API_KEY || '', { to: params.email, subject, text: plainBody, html })
      : 'Formatted & Logged (Sandbox)';
    logs.push(await dbLogNotification({
      eventKey: params.eventKey,
      channel: 'EMAIL',
      recipient: params.email,
      orderRef: params.orderRef || '',
      subject,
      message: plainBody,
      status,
    }));
  }

  return logs;
}

export async function triggerOrderNotification(order: Order, eventKey: NotificationEventKey) {
  const vars = buildOrderVars(order);
  return triggerNotification({
    eventKey,
    phone: order.customer.phone,
    email: order.customer.email || undefined,
    orderRef: `${order.id} (${order.invoiceNo})`,
    vars,
  });
}
