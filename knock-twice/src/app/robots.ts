import type { MetadataRoute } from 'next';
import { business } from '@/config/business';
import { isProduction } from '@/config/integrations';

export default function robots(): MetadataRoute.Robots {
  if (!isProduction()) {
    // Preview / pre-launch: keep every crawler out.
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/request-an-estimate/received', '/request-an-estimate/not-sent'] }],
    sitemap: `${business.url}/sitemap.xml`,
    host: business.url,
  };
}
