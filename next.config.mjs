/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ['mysql2', 'pg', '@electric-sql/pglite'],
};

export default nextConfig;
