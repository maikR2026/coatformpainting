import type { NextConfig } from 'next';
import { fileURLToPath } from 'node:url';
import { integrations } from './src/config/integrations';

const isDev = process.env.NODE_ENV !== 'production';

/**
 * Content Security Policy.
 * - No third-party scripts at all. Leaflet is bundled and self-hosted.
 * - 'unsafe-inline' for scripts is required by Next.js for statically rendered
 *   pages (its inline bootstrap scripts). A nonce-based policy would force every
 *   page to render dynamically; see README "Security" for the trade-off.
 * - Map tiles are the only external resource, and load only after the visitor
 *   clicks "Show interactive map".
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${integrations.map.tileHost}`,
  "font-src 'self'",
  `connect-src 'self'${isDev ? ' ws:' : ''}`,
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  async headers() {
    const headers = [{ source: '/:path*', headers: securityHeaders }];
    if (process.env.SITE_MODE !== 'production') {
      // Belt and braces for preview deployments: noindex at the HTTP level too.
      headers.push({ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] });
    }
    return headers;
  },
  async redirects() {
    return [
      { source: '/estimate', destination: '/request-an-estimate', permanent: true },
      { source: '/quote', destination: '/request-an-estimate', permanent: true },
      { source: '/get-a-quote', destination: '/request-an-estimate', permanent: true },
      { source: '/book', destination: '/request-an-estimate', permanent: true },
      { source: '/blog', destination: '/resources', permanent: true },
      { source: '/blog/:slug', destination: '/resources/:slug', permanent: true },
      { source: '/advice', destination: '/resources', permanent: true },
      { source: '/areas', destination: '/service-areas', permanent: true },
      { source: '/areas/:slug', destination: '/service-areas/:slug', permanent: true },
      { source: '/locations/:slug', destination: '/service-areas/:slug', permanent: true },
      { source: '/privacy', destination: '/legal/privacy-policy', permanent: true },
      { source: '/privacy-policy', destination: '/legal/privacy-policy', permanent: true },
      { source: '/terms', destination: '/legal/terms-of-use', permanent: true },
      { source: '/services/cameras', destination: '/services/security-camera-installation', permanent: true },
      { source: '/services/alarms', destination: '/services/wireless-alarm-installation', permanent: true },
      { source: '/services/doorbells', destination: '/services/video-doorbell-installation', permanent: true },
      { source: '/service-areas/north-york', destination: '/service-areas/toronto#north-york', permanent: false },
      { source: '/service-areas/scarborough', destination: '/service-areas/toronto#scarborough', permanent: false },
      { source: '/service-areas/etobicoke', destination: '/service-areas/toronto#etobicoke', permanent: false },
      { source: '/service-areas/east-york', destination: '/service-areas/toronto#east-york', permanent: false },
      { source: '/service-areas/york', destination: '/service-areas/toronto#york', permanent: false },
    ];
  },
};

export default nextConfig;
