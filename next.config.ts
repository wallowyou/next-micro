

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim();
const normalizedBasePath = basePath === "/" ? "" : basePath;
const assetPrefixBase = (process.env.NEXT_PUBLIC_ASSET_PREFIX || "http://localhost:9000").trim();
const assetPrefix =
  normalizedBasePath && !assetPrefixBase.endsWith(normalizedBasePath)
    ? `${assetPrefixBase}${normalizedBasePath}`
    : assetPrefixBase;

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: normalizedBasePath,
  assetPrefix,
  serverExternalPackages: ['esbuild-wasm'],
  productionBrowserSourceMaps: false, // enable browser source map generation during the production build
  // Configure pageExtensions to include md and mdx
  pageExtensions: ['ts', 'tsx', 'js', 'jsx'],
  experimental: {
    optimizePackageImports: [
      '@heroicons/react',
    ],
  },
  typescript: {
    // https://nextjs.org/docs/api-reference/next.config.js/ignoring-typescript-errors
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,
  // CORS headers for micro-app integration
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, PATCH, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'X-Requested-With, Content-Type, Authorization' },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
        ],
      },
    ]
  },
  output: 'standalone',

}

export default nextConfig;
