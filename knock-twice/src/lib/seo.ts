import type { Metadata } from 'next';
import { business } from '@/config/business';
import { isProduction } from '@/config/integrations';

export const absoluteUrl = (path = '/') => new URL(path, business.url).toString();

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Force noindex (drafts, unreviewed pages, utility pages). */
  noindex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  /** Use the title exactly, without the brand suffix. */
  absoluteTitle?: boolean;
};

export function pageMetadata(m: PageMeta): Metadata {
  const index = isProduction() && !m.noindex;
  return {
    title: m.absoluteTitle ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: { canonical: m.path },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: m.type ?? 'website',
      url: m.path,
      title: m.title,
      description: m.description,
      siteName: business.name,
      locale: 'en_CA',
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: `${business.name} logo` }],
      ...(m.type === 'article' ? { publishedTime: m.publishedTime, modifiedTime: m.modifiedTime ?? m.publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: ['/og-image.png'] },
  };
}
