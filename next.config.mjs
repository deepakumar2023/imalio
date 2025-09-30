/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",        // Static export mode
  trailingSlash: true,     // Adds trailing slash to paths
  images: {
    unoptimized: true,     // Disables Next.js image optimization
  },
};

export default nextConfig;
