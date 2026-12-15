import { NextResponse } from 'next/server';
import { buildCheckoutQuote } from '@/lib/commerce';

export async function POST(req: Request) {
  const body = await req.json();
  const quote = await buildCheckoutQuote(body);
  if (quote.error) return NextResponse.json(quote, { status: 400 });
  return NextResponse.json(quote);
}
