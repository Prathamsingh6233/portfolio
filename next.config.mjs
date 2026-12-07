/** @type {import('next').NextConfig} */
// BASE_PATH is set automatically by the GitHub Pages workflow (e.g. "/pratham-portfolio").
// Leave it empty for Vercel, Netlify or a custom domain.
const basePath = process.env.BASE_PATH || '';

const nextConfig = {
  // Static export: `npm run build` writes a ready-to-host site to /out
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  basePath,
};

export default nextConfig;
