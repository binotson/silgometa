import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  // The site is served only over HTTPS. Subdomains are not included.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Loaded from node_modules at runtime by the contact API route.
  serverExternalPackages: ["nodemailer"],
  experimental: {
    agentUpgrade: "security",
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // www.silgometa.com.ng forwards to the canonical bare domain, keeping the path.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.silgometa.com.ng" }],
        destination: "https://silgometa.com.ng/:path*",
        permanent: true,
      },
      {
        source: "/projects/asteks-commercial-paper",
        destination: "/projects/commercial-paper-readiness",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
