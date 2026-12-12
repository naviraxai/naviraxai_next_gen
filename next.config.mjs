/**
 * Static export: the site is pre-rendered to ./out and served from
 * Firebase Hosting (free Spark plan). Security headers are set in firebase.json.
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  images: { unoptimized: true }
};
export default nextConfig;
