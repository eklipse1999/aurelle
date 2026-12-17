import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Off so that demo analytics are not counted twice in development.
  reactStrictMode: false,
  // Keep Next.js rooted in this folder even if a lockfile exists higher up.
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
