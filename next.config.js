/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration pour éviter les erreurs CSP avec NextAuth
  serverExternalPackages: ['bcryptjs'],
  // Ignorer les erreurs ESLint pendant le build de prod pour éviter les échecs
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Headers de sécurité ajustés pour le développement
  async headers() {
    const isDev = process.env.NODE_ENV === 'development';
    
    if (isDev) {
      // Configuration très permissive pour le développement avec Turbopack
      // Désactiver CSP en mode développement pour éviter les conflits
      return [];
    }
    
    // Configuration plus stricte pour la production
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              // Autoriser les scripts blob: nécessaires à Next.js et NextAuth côté client
              "script-src 'self' 'unsafe-eval' 'unsafe-inline' blob: https://accounts.google.com https://apis.google.com https://connect.facebook.net",
              // Certains navigateurs respectent script-src-elem séparément
              "script-src-elem 'self' 'unsafe-inline' blob: https://accounts.google.com https://apis.google.com https://connect.facebook.net",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              // Autoriser les workers blob: utilisés par Next.js
              "worker-src 'self' blob:",
              "connect-src 'self' https://accounts.google.com https://www.googleapis.com https://graph.facebook.com",
              "frame-src 'self' https://accounts.google.com https://www.facebook.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'"
            ].join('; '),
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Redirection pour OAuth
  async redirects() {
    return [
      {
        source: '/oauth/:path*',
        destination: '/api/auth/:path*',
        permanent: false,
      },
    ];
  },

  // Configuration des images
  images: {
    // Next.js 15: utiliser remotePatterns au lieu de domains
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '**',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'platform-lookaside.fbsbx.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'dummyimage.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'kaas.hpcloud.hp.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'm.media-amazon.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'imgs.search.brave.com',
        pathname: '/**',
      },
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  // Configuration pour le développement
  poweredByHeader: false,
  
  // Webpack configuration pour éviter les conflits
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
      };
    }
    return config;
  },
};

module.exports = nextConfig;
