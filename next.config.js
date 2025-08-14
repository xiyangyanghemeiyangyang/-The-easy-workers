/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.baidu.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.sinaimg.cn',
        pathname: '/**',
      }
    ],
  },
}

module.exports = nextConfig