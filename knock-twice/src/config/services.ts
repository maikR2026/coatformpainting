/**
 * SERVICES CONFIGURATION
 *
 * `enabled: false` hides a service everywhere: navigation, pages, sitemap,
 * structured data and the estimate form. Optional specialist services are
 * switched off until the business confirms it can legally and safely offer them.
 */

export type ServiceSlug =
  | 'security-camera-installation'
  | 'wireless-alarm-installation'
  | 'video-doorbell-installation'
  | 'customer-owned-equipment-installation'
  | 'troubleshooting-and-support';

export type CoreService = {
  slug: ServiceSlug;
  name: string;
  navLabel: string;
  short: string;
  enabled: boolean;
  /** Value used by the estimate form. */
  formValue: string;
};

export const coreServices: CoreService[] = [
  {
    slug: 'security-camera-installation',
    name: 'Security camera installation',
    navLabel: 'Security cameras',
    short: 'Battery and wireless cameras placed, mounted, connected and set up on your phone — with a walkthrough so you know how to use them.',
    enabled: true,
    formValue: 'cameras',
  },
  {
    slug: 'wireless-alarm-installation',
    name: 'Wireless alarm installation',
    navLabel: 'Wireless alarms',
    short: 'Panels, keypads, door and window contacts and motion sensors installed, tested zone by zone and explained in plain language.',
    enabled: true,
    formValue: 'alarm',
  },
  {
    slug: 'video-doorbell-installation',
    name: 'Video doorbell installation',
    navLabel: 'Video doorbells',
    short: 'Battery video doorbells mounted at the right height and angle, connected to your Wi-Fi and app, and tested at the door.',
    enabled: true,
    formValue: 'doorbell',
  },
  {
    slug: 'customer-owned-equipment-installation',
    name: 'Installation of equipment you already own',
    navLabel: 'Your own equipment',
    short: 'Bought a camera kit or alarm system and don’t want to install it yourself? We check compatibility and install it properly.',
    enabled: true,
    formValue: 'own-equipment',
  },
  {
    slug: 'troubleshooting-and-support',
    name: 'Troubleshooting, setup and training',
    navLabel: 'Troubleshooting & support',
    short: 'Cameras offline, alerts not arriving, app confusion? We diagnose, reconfigure and show you how everything works.',
    enabled: true,
    formValue: 'troubleshooting',
  },
];

/**
 * OPTIONAL / SPECIALIST SERVICES — hidden unless confirmed.
 * Turn one on only when the business can actually provide it (including any
 * licensing — e.g. electrical work in Ontario is regulated).
 */
export const optionalServices = {
  wiredCameras: { enabled: false, label: 'Wired / PoE camera systems' },
  professionalMonitoring: { enabled: false, label: 'Professional alarm monitoring' },
  electricalWork: { enabled: false, label: 'Electrical work' },
  /** Photo uploads on the estimate form. Requires secure storage — see README before enabling. */
  photoUploads: { enabled: false, label: 'Photo uploads on the estimate form' },
  /** Marketing emails. If enabled, the form shows a separate, unchecked opt-in. */
  marketingEmails: { enabled: false, label: 'Marketing email subscriptions' },
};

export const enabledServices = () => coreServices.filter((s) => s.enabled);
export const getService = (slug: string) => coreServices.find((s) => s.slug === slug && s.enabled);
export const serviceHref = (slug: ServiceSlug) => `/services/${slug}`;
