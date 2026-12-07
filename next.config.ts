import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const hasGoogleAds = Boolean(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim());

const SEO_MARKDOWN_PATHS = [
  "/cozinhas-planejadas",
  "/areas-gourmet",
  "/closets-e-dormitorios",
  "/salas-e-paineis",
  "/moveis-planejados-jundiai",
  "/moveis-planejados-campo-limpo-paulista",
] as const;

const cspDirectives = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    isProd ? "" : "'unsafe-eval'",
    "https://www.googletagmanager.com",
    "https://www.google-analytics.com",
    "https://googleads.g.doubleclick.net",
    hasGoogleAds ? "https://www.googleadservices.com" : "",
  ]
    .filter(Boolean)
    .join(" "),
  "style-src 'self' 'unsafe-inline'",
  [
    "img-src 'self' data: blob: https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://googleads.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://www.google.com.br",
    hasGoogleAds
      ? "https://www.googleadservices.com https://pagead2.googlesyndication.com"
      : "",
  ]
    .filter(Boolean)
    .join(" "),
  "font-src 'self' data:",
  "media-src 'self'",
  "frame-src 'none'",
  "worker-src 'self' blob:",
  [
    "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://www.google.com.br",
    hasGoogleAds
      ? "https://www.googleadservices.com https://pagead2.googlesyndication.com"
      : "",
  ]
    .filter(Boolean)
    .join(" "),
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  isProd ? "upgrade-insecure-requests" : "",
]
  .filter(Boolean)
  .join("; ");

const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin",
  },
  {
    key: "X-Permitted-Cross-Domain-Policies",
    value: "none",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Content-Security-Policy",
    value: cspDirectives,
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    ...(process.env.DEV_LAN_ORIGIN ? [process.env.DEV_LAN_ORIGIN] : []),
  ],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 92, 100],
    deviceSizes: [750, 1200, 1920],
    imageSizes: [384],
  },
  async rewrites() {
    const markdownAcceptHas = [
      {
        type: "header" as const,
        key: "accept",
        value: ".*[tT][eE][xX][tT]/[mM][aA][rR][kK][dD][oO][wW][nN].*",
      },
    ];
    const markdownAcceptMissing = [
      {
        type: "header" as const,
        key: "accept",
        value:
          ".*[tT][eE][xX][tT]/[mM][aA][rR][kK][dD][oO][wW][nN]\\s*;\\s*[qQ]\\s*=\\s*0(\\.0+)?(\\s*,|$).*",
      },
    ];

    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/api/markdown",
          has: markdownAcceptHas,
          missing: markdownAcceptMissing,
        },
        {
          source: "/privacidade",
          destination: "/api/markdown/privacidade",
          has: markdownAcceptHas,
          missing: markdownAcceptMissing,
        },
        {
          source: "/cookies",
          destination: "/api/markdown/cookies",
          has: markdownAcceptHas,
          missing: markdownAcceptMissing,
        },
        ...SEO_MARKDOWN_PATHS.map((source) => ({
          source,
          destination: `/api/markdown${source}`,
          has: markdownAcceptHas,
          missing: markdownAcceptMissing,
        })),
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      {
        source: "/",
        headers: [
          {
            key: "Vary",
            value:
              "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
          },
        ],
      },
      {
        source: "/privacidade",
        headers: [
          {
            key: "Vary",
            value:
              "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
          },
        ],
      },
      {
        source: "/cookies",
        headers: [
          {
            key: "Vary",
            value:
              "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
          },
        ],
      },
      ...SEO_MARKDOWN_PATHS.map((source) => ({
        source,
        headers: [
          {
            key: "Vary",
            value:
              "rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, Accept",
          },
        ],
      })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
