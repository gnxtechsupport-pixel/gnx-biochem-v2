import { NextResponse } from 'next/server';
import { dbAddReview } from '@/lib/pg';

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const body = await req.json();
  if (!body.name || !body.text) {
    return NextResponse.json({ error: 'Please enter your name and review.' }, { status: 400 });
  }
  const review = await dbAddReview(id, body);
  if (!review) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  return NextResponse.json({ review }, { status: 201 });
}
