import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbDeleteProduct, dbDeleteProductPack, dbUpdateProduct, DuplicateProductError } from '@/lib/pg';

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = await req.json();

  let imgFile = body.img;
  if (body.imageDataUrl) {
    const m = String(body.imageDataUrl).match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
    if (m) {
      const ext = m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
      const safe = String(body.name || id).toLowerCase().replace(/[^a-z0-9_-]/g, '_').slice(0, 36);
      imgFile = `${safe}_${Date.now().toString().slice(-5)}.${ext}`;
      fs.writeFileSync(path.join(process.cwd(), 'public', 'assets', 'img', imgFile), Buffer.from(m[2], 'base64'));
    }
  }

  try {
    const product = await dbUpdateProduct(id, { ...body, ...(imgFile ? { img: imgFile } : {}) });
    if (!product) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    return NextResponse.json({ product });
  } catch (err) {
    if (err instanceof DuplicateProductError) {
      return NextResponse.json(
        { error: err.message, duplicateId: err.duplicateId, duplicateName: err.duplicateName },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: err instanceof Error ? err.message : 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await ctx.params;
  const url = new URL(req.url);
  const sku = (url.searchParams.get('sku') || '').trim();

  if (sku) {
    const res = await dbDeleteProductPack(id, sku);
    if (!res.ok) return NextResponse.json({ error: res.error || 'Could not remove pack variety' }, { status: 400 });
    return NextResponse.json({ deletedPack: true, sku, product: res.product });
  }

  const deleted = await dbDeleteProduct(id);
  if (!deleted) return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  return NextResponse.json({ deleted: true, id });
}
