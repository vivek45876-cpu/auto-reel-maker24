import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'about.html',
          'privacy.html',
          'terms.html',
          'guides/index.html',
          'guides/beat-sync-reel-editing-guide.html',
          'guides/mp4-export-settings-reels-shorts-whatsapp.html',
          'guides/voiceover-audio-ducking-captions-guide.html',
          'guides/on-device-video-rendering-privacy.html',
          'robots.txt',
          'sitemap.xml',
          'ads.txt',
          'screenshots/mobile-studio.png',
          'screenshots/desktop-studio.png',
        ],
        manifest: {
          id: '/',
          name: 'Auto Reel Maker 24',
          short_name: 'AutoReel24',
          lang: 'en',
          dir: 'ltr',
          description:
            'Beat-synced vertical video reel and status maker for photos, video clips, music, voiceover, and kinetic captions.',
          theme_color: '#0B0D10',
          background_color: '#0B0D10',
          display: 'standalone',
          orientation: 'portrait',
          start_url: '/',
          scope: '/',
          categories: ['photo', 'video', 'entertainment'],
          prefer_related_applications: false,
          shortcuts: [
            {
              name: 'Create Auto-Cut Reel',
              short_name: 'New Reel',
              url: '/#media',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: '1-Tap Trending Styles',
              short_name: 'Trending',
              url: '/#templates',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
          ],
          screenshots: [
            {
              src: '/screenshots/mobile-studio.png',
              sizes: '540x960',
              type: 'image/png',
              form_factor: 'narrow',
              label: 'AutoReel Maker Pro Mobile Studio & 9:16 Video Monitor',
            },
            {
              src: '/screenshots/desktop-studio.png',
              sizes: '1280x720',
              type: 'image/png',
              form_factor: 'wide',
              label: 'AutoReel Maker Pro Timeline & Multi-Platform Exporter',
            },
          ],
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/about\.html$/,
            /^\/privacy\.html$/,
            /^\/terms\.html$/,
            /^\/guides(\/.*)?$/,
            /^\/autoreel-fixed\.html$/,
            /^\/robots\.txt$/,
            /^\/sitemap\.xml$/,
            /^\/ads\.txt$/,
          ],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
