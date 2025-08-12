import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        serverActions: {
            bodySizeLimit: '10mb', // Set the body size limit for server actions
        },
    },
    images: {
        domains: ['res.cloudinary.com'],
    },
};

export default nextConfig;
