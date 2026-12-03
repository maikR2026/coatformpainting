import Link from 'next/link';
import { business } from '@/config/business';
import { enabledServices, optionalServices, serviceHref } from '@/config/services';
import { activeLocations, locationHref } from '@/config/locations';
import { legalPages } from '@/content/legal';

export function SiteFooter() {
  const featuredAreas = ['toronto', 'mississauga', 'brampton', 'vaughan', 'markham', 'oakville', 'pickering', 'barrie', 'hamilton'];
  const areas = activeLocations().filter((l) => featuredAreas.includes(l.slug));
  return (
    <footer className="on-dark border-t border-line-dark bg-ink text-ivory">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/lockup-ivory.webp" alt="Knock Twice Security Systems" width={720} height={115} className="h-auto w-[15rem]" />
          <p className="mt-6 max-w-sm text-muted-dark">
            Residential camera, wireless alarm and video doorbell installation for {business.regionSummary}.
          </p>
          <dl className="mt-6 space-y-2">
            <div>
              <dt className="sr-only">Email</dt>
              <dd>
                <a className="link text-[1.1rem] font-bold" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </dd>
            </div>
            {business.phone && (
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a className="link text-[1.1rem] font-bold" href={`tel:${business.phone.e164}`}>
                    {business.phone.display}
                  </a>
                </dd>
              </div>
            )}
            {business.hours && (
              <div className="pt-2 text-muted-dark">
                <dt className="sr-only">Hours</dt>
                {business.hours.map((h) => (
                  <dd key={h.days}>
                    {h.days}: {h.opens && h.closes ? `${h.opens}–${h.closes}` : h.note ?? 'Closed'}
                  </dd>
                ))}
              </div>
            )}
          </dl>
        </div>

        <nav aria-label="Footer services" className="md:col-span-3">
          <h2 className="eyebrow">Services</h2>
          <ul className="mt-4 space-y-2.5">
            {enabledServices().map((s) => (
              <li key={s.slug}>
                <Link className="link" href={serviceHref(s.slug)}>
                  {s.navLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link className="link" href="/pricing">
                Pricing &amp; estimates
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer service areas" className="md:col-span-2">
          <h2 className="eyebrow">Areas</h2>
          <ul className="mt-4 space-y-2.5">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link className="link" href={locationHref(a.slug)}>
                  {a.name}
                </Link>
              </li>
            ))}
            <li>
              <Link className="link font-bold" href="/service-areas">
                All areas
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Footer company" className="md:col-span-3">
          <h2 className="eyebrow">Company</h2>
          <ul className="mt-4 space-y-2.5">
            {[
              ['/about', 'About'],
              ['/resources', 'Advice & resources'],
              ['/faq', 'FAQ'],
              ['/contact', 'Contact'],
              ['/request-an-estimate', 'Request an estimate'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link className="link" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-line-dark">
        <div className="wrap flex flex-col gap-4 py-6 text-[0.9rem] text-muted-dark md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {business.legalEntityName ?? business.name}.
            {!optionalServices.professionalMonitoring.enabled && ' We install self-monitored systems and do not provide alarm monitoring or emergency response.'}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalPages.map((p) => (
              <li key={p.slug}>
                <Link className="link" href={`/legal/${p.slug}`}>
                  {p.title.replace('Website ', '')}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
