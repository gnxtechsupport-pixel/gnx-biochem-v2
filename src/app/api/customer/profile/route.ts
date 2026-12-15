import { NextResponse } from 'next/server';
import { verifyCustomerToken } from '@/lib/auth';
import { dbUpdateCustomerProfile } from '@/lib/pg';

export async function PATCH(req: Request) {
  const sess = verifyCustomerToken(req.headers.get('authorization'));
  if (!sess) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const profile = await dbUpdateCustomerProfile(sess.phone, body);
  return NextResponse.json({ profile });
}
