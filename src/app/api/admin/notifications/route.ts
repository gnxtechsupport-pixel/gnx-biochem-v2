import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { DEFAULT_NOTIFICATION_TEMPLATES, SAMPLE_PREVIEW_VARS } from '@/lib/notifications';
import { triggerNotification } from '@/lib/notify-dispatch';
import { dbGetNotificationLogs, dbGetNotificationTemplates, dbSaveNotificationTemplate } from '@/lib/pg';
import type { NotificationEventKey } from '@/types';

export async function GET(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const [templates, logs] = await Promise.all([
    dbGetNotificationTemplates(),
    dbGetNotificationLogs(80),
  ]);
  return NextResponse.json({ templates, logs });
}

export async function PUT(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  if (body.reset === true && body.eventKey) {
    const def = DEFAULT_NOTIFICATION_TEMPLATES.find(t => t.eventKey === body.eventKey);
    if (!def) return NextResponse.json({ error: 'Unknown template' }, { status: 404 });
    const saved = await dbSaveNotificationTemplate(def);
    return NextResponse.json({ template: saved, templates: await dbGetNotificationTemplates() });
  }
  const saved = await dbSaveNotificationTemplate(body);
  if (!saved) return NextResponse.json({ error: 'Unknown eventKey' }, { status: 400 });
  return NextResponse.json({ template: saved, templates: await dbGetNotificationTemplates() });
}

export async function POST(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  const eventKey = body.eventKey as NotificationEventKey;
  const phone = String(body.phone || '9876543210').replace(/\D/g, '').slice(-10);
  const email = String(body.email || 'care@gnxbiochem.com').trim();
  const logs = await triggerNotification({
    eventKey,
    phone,
    email,
    orderRef: 'TEST-PREVIEW',
    vars: { ...SAMPLE_PREVIEW_VARS, phone, email },
  });
  return NextResponse.json({ ok: true, logs });
}
