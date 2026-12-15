import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbUpdateSettings } from '@/lib/pg';

export async function PATCH(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  return NextResponse.json({ settings: await dbUpdateSettings(body) });
}
