import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbAddEnquiry } from '@/lib/pg';

export async function POST(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  if (!body.name || !body.phone) return NextResponse.json({ error: 'Name and phone are required.' }, { status: 400 });
  const enquiry = await dbAddEnquiry(body);
  return NextResponse.json({ enquiry }, { status: 201 });
}
