import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Navin version aala tar user la vicharto (seller form bharat asel tar auto reload nako)
      registerType: 'prompt',

      // Precache madhe ajun ya static files
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png', 'logo.svg'],

      manifest: {
        name: 'DukaanLink',
        short_name: 'DukaanLink',
        description:
          'Create a WhatsApp storefront for your small business in minutes.',
        theme_color: '#0f766e',
        background_color: '#fafaf9',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        lang: 'en',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },

      workbox: {
        // Build veli cache honare files (app shell)
        globPatterns: ['**/*.{js,css,html,svg,png,ico}'],

        // SPA: /s/abc sarkhya URL var pan index.html
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/__\//],

        // Product images vaprtana cache (pahile cache, nasel tar network)
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/images/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'product-images',
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
    }),
  ],
});