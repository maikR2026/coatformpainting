import Link from 'next/link';
import type { Metadata } from 'next';
import { ButtonLink, Eyebrow } from '@/components/ui';
import { enabledServices, serviceHref } from '@/config/services';

export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="wrap grid gap-12 py-20 md:grid-cols-2 md:py-28">
      <div className="doorframe">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-4 text-[2.6rem] sm:text-[3.2rem]">We knocked twice. Nobody’s home.</h1>
        <p className="mt-5 max-w-md text-[1.1rem] text-muted">
          The page you’re looking for has moved or doesn’t exist. These links should get you where you need to go.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to the homepage</ButtonLink>
          <ButtonLink href="/request-an-estimate" variant="secondary">
            Request an estimate
          </ButtonLink>
        </div>
      </div>
      <nav aria-label="Helpful links" className="self-end">
        <h2 className="text-[1.5rem]">Popular pages</h2>
        <ul className="mt-4 border-t border-line">
          {[...enabledServices().map((s) => [serviceHref(s.slug), s.name]), ['/service-areas', 'Service areas'], ['/pricing', 'Pricing & estimates'], ['/resources', 'Advice & resources'], ['/contact', 'Contact']].map(([href, label]) => (
            <li key={href} className="border-b border-line">
              <Link href={href} className="flex min-h-[3.25rem] items-center font-bold hover:text-brass-deep">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
