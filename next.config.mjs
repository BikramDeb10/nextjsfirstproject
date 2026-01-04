/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      {
        hostname: "cdn.britannica.com",
      },
      {
        hostname: "thumbs.dreamstime.com",
      },

      {
        hostname: "www.celebritycruises.com",
      },
    ],
  },
};

export default nextConfig;
