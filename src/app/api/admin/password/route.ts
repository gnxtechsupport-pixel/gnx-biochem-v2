import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbChangeAdminPassword } from '@/lib/pg';

export async function POST(req: Request) {
  const sess = verifyAdminToken(req.headers.get('authorization'));
  if (!sess) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();
  const res = await dbChangeAdminPassword(sess.user, String(body.oldPassword || ''), String(body.newPassword || ''));
  return NextResponse.json(res, { status: res.ok ? 200 : 400 });
}
