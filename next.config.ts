import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  typedRoutes: true,
  experimental: {
    // Compiles MDX with the compiler that is part of Next.js. The default one
    // gives the same HTML for this content, but needs over 100 more packages.
    mdxRs: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  turbopack: {
    rules: {
      '*.mdx': {
        loaders: ['./src/content/loader.ts'],
        as: '*.mdx',
      },
    },
  },
};

export default createMDX()(nextConfig);
