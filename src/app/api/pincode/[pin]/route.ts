import { NextResponse } from 'next/server';
import { lookupPincode } from '@/lib/commerce';
import { dbGetSettings } from '@/lib/pg';

export async function GET(_req: Request, ctx: { params: Promise<{ pin: string }> }) {
  const { pin } = await ctx.params;
  const settings = await dbGetSettings();
  return NextResponse.json(lookupPincode(pin, settings));
}
