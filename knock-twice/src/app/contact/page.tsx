import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { business } from '@/config/business';
import { Breadcrumbs, ButtonLink, Eyebrow } from '@/components/ui';

export const metadata = pageMetadata({
  title: 'Contact',
  description: `Contact Knock Twice Security Systems by email at ${business.email}, or send an estimate request for cameras, alarms or doorbells in Toronto, the GTA and nearby.`,
  path: '/contact',
});

export default function ContactPage() {
  return (
    <section>
      <div className="wrap pt-8 pb-24">
        <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
        <div className="mt-10 grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-5 text-[2.6rem] leading-[1.05] sm:text-[3.4rem]">Let’s talk about your home.</h1>
            <p className="mt-6 max-w-xl text-[1.15rem] text-muted">
              The quickest way to get a quote is the estimate request form — it asks the questions we’d ask anyway. For anything else, email us.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href="/request-an-estimate">Request an estimate</ButtonLink>
            </div>
          </div>

          <div className="on-dark bg-ink p-8 text-ivory sm:p-10">
            <dl className="space-y-8">
              <div>
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${business.email}`} className="link break-all font-serif text-[1.9rem]">
                    {business.email}
                  </a>
                </dd>
              </div>
              {business.phone && (
                <div>
                  <dt className="eyebrow">Phone</dt>
                  <dd className="mt-2">
                    <a href={`tel:${business.phone.e164}`} className="link font-serif text-[1.9rem]">
                      {business.phone.display}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="eyebrow">Hours</dt>
                <dd className="mt-2 text-muted-dark">
                  {business.hours ? (
                    <ul>
                      {business.hours.map((h) => (
                        <li key={h.days}>
                          {h.days}: {h.opens && h.closes ? `${h.opens}–${h.closes}` : h.note ?? 'Closed'}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    'We reply to messages during business hours.'
                  )}
                  {business.responseStatement && <p className="mt-2">{business.responseStatement}</p>}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Service area</dt>
                <dd className="mt-2 text-muted-dark">
                  Toronto and the GTA (Peel, York, Durham, Halton), plus nearby Simcoe County communities and Hamilton.{' '}
                  <Link href="/service-areas" className="link text-ivory">
                    See all areas
                  </Link>
                  . We visit homes by appointment; we don’t have a public office.
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-16 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
          {[
            ['Not for emergencies', 'We don’t provide emergency response or alarm monitoring. If you are in danger or see a crime in progress, call 911.'],
            ['Never send codes or passwords', 'Please don’t email alarm codes, account passwords or Wi-Fi passwords. We will never ask for them.'],
            ['Accessibility', 'If you’d like us to communicate in a particular way — for example email only, or written instructions — just let us know.'],
          ].map(([t, d]) => (
            <div key={t}>
              <h2 className="font-sans text-[1.1rem] font-bold tracking-normal">{t}</h2>
              <p className="mt-2 text-muted">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
