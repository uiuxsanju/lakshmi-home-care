/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: `npm run build` writes a plain HTML site to /out
  // that can be hosted anywhere (Netlify, Vercel, Hostinger, GitHub Pages...).
  output: "export",
  images: { unoptimized: true },
};
export default nextConfig;
