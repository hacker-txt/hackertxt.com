// Cloudflare Pages dev platform — conditionally loaded to avoid import errors on Vercel
let nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
};

try {
  const { setupDevPlatform } = await import('@cloudflare/next-on-pages/next-dev');
  if (process.env.NODE_ENV === 'development') {
    await setupDevPlatform();
  }
} catch {
  // Not running in CF Pages dev mode — ignore
}

export default nextConfig;
