import path from 'path';
import type { NextConfig } from 'next';
import webpack from 'webpack';

const lessHack = `
true;
@import "${path.resolve(__dirname, 'src/assets/styles/core/canvas.less')}";
@import "${path.resolve(__dirname, 'src/assets/styles/core/tooltip.less')}";
@import "${path.resolve(__dirname, 'src/assets/styles/core/contextmenu.less')}";
@import "${path.resolve(__dirname, 'src/assets/styles/fabricjs/fabricjs.less')}";
@import "${path.resolve(__dirname, 'src/assets/styles/index.less')}";
`;

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  experimental: {
    ppr: true,
  },
  reactStrictMode: false,
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  transpilePackages: ['antd', '@ant-design/icons', 'braft-editor', 'mpld3', 'fabric'],
  images: {
    remotePatterns: [
      {
        hostname: 'avatar.vercel.sh',
      },
    ],
  },
  webpack: (config, { isServer }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      'react-router-dom': path.resolve(__dirname, 'src/next/router-shim.js'),
      'react-albus': path.resolve(__dirname, 'src/next/react-albus.js'),
    };
    config.resolve.fallback = {
      ...(config.resolve.fallback || {}),
      fs: false,
      canvas: false,
      encoding: false,
    };
    const cssLoader = {
      loader: 'css-loader',
      options: { url: false, import: true, modules: false },
    };
    config.module.rules.push({
      test: /\.node$/,
      type: 'asset/resource',
    });
    if (!isServer) {
      config.plugins.push(new webpack.IgnorePlugin({ resourceRegExp: /^canvas$/ }));
    }
    config.module.rules.push({
      test: /\.css$/,
      use: [
        'style-loader',
        {
          loader: 'css-loader',
          options: { url: false, import: true, modules: false },
        },
        'postcss-loader',
      ],
    });
    config.module.rules.push({
      test: /\.less$/,
      use: [
        'style-loader',
        cssLoader,
        {
          loader: 'less-loader',
          options: {
            lessOptions: {
              javascriptEnabled: true,
              relativeUrls: false,
              modifyVars: { hack: lessHack },
              paths: [path.resolve(__dirname, 'src'), path.resolve(__dirname, 'node_modules')],
            },
          },
        },
      ],
    });
    return config;
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Referrer-Policy',
            value: 'no-referrer-when-downgrade',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
