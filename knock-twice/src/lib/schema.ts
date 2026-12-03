import { business } from '@/config/business';
import { activeLocations } from '@/config/locations';
import { absoluteUrl } from './seo';

/**
 * One business entity, referenced by @id everywhere. We deliberately use
 * Organization (not LocalBusiness) because there is no public street address,
 * and we never invent one. Fields without confirmed values are omitted.
 */
export const BUSINESS_ID = `${business.url}/#organization`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': BUSINESS_ID,
    name: business.name,
    url: business.url,
    logo: absoluteUrl('/brand/logo-dark.png'),
    email: business.email,
    ...(business.phone ? { telephone: business.phone.e164 } : {}),
    ...(business.social.length ? { sameAs: business.social.map((s) => s.url) } : {}),
    areaServed: activeLocations().map((l) => ({ '@type': 'City', name: `${l.name}, Ontario` })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${business.url}/#website`,
    url: business.url,
    name: business.name,
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en-CA',
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; areas?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { '@id': BUSINESS_ID },
    areaServed: (opts.areas ?? activeLocations().map((l) => l.name)).map((n) => ({ '@type': 'City', name: `${n}, Ontario` })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; published: string; updated?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: absoluteUrl(a.path),
    datePublished: a.published,
    dateModified: a.updated ?? a.published,
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    image: absoluteUrl('/og-image.png'),
    inLanguage: 'en-CA',
  };
}

/** Serialize JSON-LD safely for an inline <script> (prevents </script> breakouts). */
export const jsonLdString = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
