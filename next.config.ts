import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    // output: 'export',
    reactCompiler: true,
    devIndicators: false,
    allowedDevOrigins: process.env.DEV_ORIGIN ? [process.env.DEV_ORIGIN] : [],
};

export default nextConfig;
