/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/about', destination: '/contact', permanent: true },
      { source: '/project/1', destination: '/work/seb-nexus', permanent: true },
    ];
  },
};

export default nextConfig;
