import type { MetadataRoute } from 'next';
import { indexablePaths } from '@/lib/routes';
import { absoluteUrl } from '@/lib/seo';

/** Only approved, indexable pages. Draft locations and unreviewed legal pages are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths().map((p) => ({ url: absoluteUrl(p.path), lastModified: p.lastModified, changeFrequency: p.changeFrequency, priority: p.priority }));
}
