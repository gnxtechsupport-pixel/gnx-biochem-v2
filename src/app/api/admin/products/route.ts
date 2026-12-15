import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { dbAddProduct } from '@/lib/pg';

export async function POST(req: Request) {
  if (!verifyAdminToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const body = await req.json();
  if (!body.name) return NextResponse.json({ error: 'Product name is required.' }, { status: 400 });

  let imgFile = body.img || 'novel.jpg';
  if (body.imageDataUrl) {
    const m = String(body.imageDataUrl).match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/i);
    if (m) {
      const ext = m[1].toLowerCase() === 'jpeg' ? 'jpg' : m[1].toLowerCase();
      const safe = String(body.name).toLowerCase().replace(/[^a-z0-9_-]/g, '_').slice(0, 36);
      imgFile = `${safe}_${Date.now().toString().slice(-5)}.${ext}`;
      fs.writeFileSync(path.join(process.cwd(), 'public', 'assets', 'img', imgFile), Buffer.from(m[2], 'base64'));
    }
  }
  const product = await dbAddProduct({ ...body, img: imgFile });
  return NextResponse.json({ product }, { status: 201 });
}
