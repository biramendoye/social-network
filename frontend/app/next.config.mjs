/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
     domains: ['localhost'], // Corrected to remove the port number
  },
  reactStrictMode: true,
 };
 
 export default nextConfig;
 