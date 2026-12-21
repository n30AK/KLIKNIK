/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
      {
        protocol: 'https',
        hostname: '*.shopee.co.id',
      },
      {
        protocol: 'https',
        hostname: '*.tokopedia.com',
      },
    ],
  },
};

module.exports = nextConfig;
