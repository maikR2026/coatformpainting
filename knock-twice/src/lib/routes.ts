import { enabledServices, serviceHref } from '@/config/services';
import { activeLocations, isIndexable, locationHref } from '@/config/locations';
import { articles } from '@/content/articles';
import { legalPages } from '@/content/legal';
import { business } from '@/config/business';

type Entry = { path: string; lastModified?: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number };

/** Every page that may appear in the sitemap. Used by sitemap.ts and the link checker. */
export function indexablePaths(): Entry[] {
  const out: Entry[] = [
    { path: '/', changeFrequency: 'monthly', priority: 1 },
    { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
    ...enabledServices().map((s) => ({ path: serviceHref(s.slug), changeFrequency: 'monthly' as const, priority: 0.9 })),
    { path: '/pricing', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/service-areas', changeFrequency: 'monthly', priority: 0.8 },
    ...activeLocations()
      .filter(isIndexable)
      .map((l) => ({ path: locationHref(l.slug), changeFrequency: 'monthly' as const, priority: 0.7 })),
    { path: '/about', changeFrequency: 'yearly', priority: 0.5 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.6 },
    { path: '/request-an-estimate', changeFrequency: 'yearly', priority: 0.8 },
    { path: '/faq', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/resources', changeFrequency: 'weekly', priority: 0.6 },
    ...articles.map((a) => ({ path: `/resources/${a.slug}`, lastModified: a.updated ?? a.published, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
  if (business.legalPagesReviewed) {
    out.push(...legalPages.map((p) => ({ path: `/legal/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.2 })));
  }
  return out;
}
