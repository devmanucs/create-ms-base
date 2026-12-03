import type { NextConfig } from "next";

const API_URL = process.env.API_URL;

const nextConfig: NextConfig = {
  reactCompiler: true,
  // O navegador fala só com a origem do front: o cookie de sessão fica same-site e o CORS não se aplica.
  async rewrites() {
    return API_URL ? [{ source: "/api/:path*", destination: `${API_URL}/:path*` }] : [];
  },
};

export default nextConfig;
