/**
 * THIRD-PARTY INTEGRATIONS — kept deliberately minimal.
 *
 * Secrets never live in this file. API keys go in server-side environment
 * variables only (see .env.example).
 */

export const integrations = {
  /**
   * Interactive maps on service-area pages (Leaflet, loaded only when a visitor
   * clicks "Show interactive map", so no third-party request happens before that).
   *
   * Default: OpenStreetMap's standard tiles. The OSM Foundation's tile usage
   * policy allows light use with attribution but offers no service guarantee.
   * For production traffic, consider a commercial provider (e.g. MapTiler or
   * Stadia Maps) with a domain-restricted public key, and update `tileUrl`,
   * `attribution` and `tileHost` (the CSP in next.config.ts reads `tileHost`).
   */
  map: {
    tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    tileHost: 'https://tile.openstreetmap.org',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18,
    providerName: 'OpenStreetMap',
  },

  /**
   * Analytics: none installed. If you add one later, choose a privacy-focused,
   * cookieless tool, update the privacy policy and CSP, and never send form
   * contents, postal codes or any security details as events or URL parameters.
   */
  analytics: { provider: null as null | 'plausible' },
};

/** "production" enables indexing. Anything else keeps the whole site noindex. */
export const siteMode = () => (process.env.SITE_MODE === 'production' ? 'production' : 'preview');
export const isProduction = () => siteMode() === 'production';
