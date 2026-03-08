/** @type {import('next').NextConfig} */
const nextConfig = {
    optimizeFonts: false,
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "images.unsplash.com",
            },
            {
                protocol: "https",
                hostname: "cdn.dummyjson.com",
            },
            {
                protocol: "https",
                hostname: "fakestoreapi.com",
            },
            {
                protocol: "https",
                hostname: "m.media-amazon.com",
            },
            {
                protocol: "https",
                hostname: "images-na.ssl-images-amazon.com",
            }
        ],
    },
};

export default nextConfig;
