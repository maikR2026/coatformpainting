import type { Metadata, Viewport } from 'next';
import { Atkinson_Hyperlegible_Next, Newsreader } from 'next/font/google';
import './globals.css';
import { business } from '@/config/business';
import { isProduction } from '@/config/integrations';
import { enabledServices, serviceHref } from '@/config/services';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { JsonLd } from '@/components/ui';
import { organizationSchema } from '@/lib/schema';

const serif = Newsreader({ subsets: ['latin'], variable: '--font-newsreader', display: 'swap', axes: ['opsz'] });
const sans = Atkinson_Hyperlegible_Next({ subsets: ['latin'], variable: '--font-atkinson', display: 'swap', adjustFontFallback: false, fallback: ['system-ui', 'Segoe UI', 'Arial'] });

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: business.name, template: `%s | ${business.shortName}` },
  description: `Residential security camera, wireless alarm and video doorbell installation for ${business.regionSummary}.`,
  applicationName: business.name,
  robots: isProduction() ? undefined : { index: false, follow: true },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : undefined,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: '#faf6ef', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const services = enabledServices().map((s) => ({ href: serviceHref(s.slug), label: s.navLabel, short: s.short }));
  return (
    <html lang="en-CA" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader services={services} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
