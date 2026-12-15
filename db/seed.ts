import { getPg, seedDatabase } from '../src/lib/pg';

async function main() {
  const pg = await getPg();
  console.log(`Connected via ${pg.mode}`);
  await seedDatabase(pg);
  const { rows: p } = await pg.query<{ c: string }>('SELECT COUNT(*)::text AS c FROM products');
  const { rows: pk } = await pg.query<{ c: string }>('SELECT COUNT(*)::text AS c FROM product_packs');
  const { rows: b } = await pg.query<{ c: string }>('SELECT COUNT(*)::text AS c FROM blogs');
  console.log(`Seed complete: ${p[0].c} products, ${pk[0].c} pack SKUs, ${b[0].c} blog articles.`);
  process.exit(0);
}

main().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
