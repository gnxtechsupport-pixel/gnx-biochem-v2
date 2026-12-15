import { NextResponse } from 'next/server';
import { dbVerifyAdmin } from '@/lib/pg';
import { signAdminToken } from '@/lib/auth';

export async function POST(req: Request) {
  const body = await req.json();
  const ok = await dbVerifyAdmin(String(body.username || ''), String(body.password || ''));
  if (!ok) return NextResponse.json({ error: 'Invalid username or password.' }, { status: 401 });
  return NextResponse.json({ token: signAdminToken(String(body.username)), user: body.username });
}
