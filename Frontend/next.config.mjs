/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Use port 3002 for Frontend
  env: {
    PORT: '3002',
  },
  serverExternalPackages: ['pino', 'thread-stream', 'pino-file'],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      'tap': false,
      'tape': false,
    }
    return config
  },
}

export default nextConfig
