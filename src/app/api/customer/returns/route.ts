import { NextResponse } from 'next/server';
import { verifyCustomerToken } from '@/lib/auth';
import { dbCreateReturnRequest } from '@/lib/pg';

export async function POST(req: Request) {
  const sess = verifyCustomerToken(req.headers.get('authorization'));
  if (!sess) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    if (!body.orderId || !body.reason) {
      return NextResponse.json({ error: 'Order ID and reason are required.' }, { status: 400 });
    }
    const request = await dbCreateReturnRequest({
      orderId: String(body.orderId),
      phone: sess.phone,
      reason: String(body.reason),
      details: String(body.details || ''),
    });
    return NextResponse.json({ request }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Could not create return request' }, { status: 400 });
  }
}
