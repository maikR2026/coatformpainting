import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { enabledServices, getService, serviceHref } from '@/config/services';
import { activeLocations, locationHref, regionOrder } from '@/config/locations';
import { pricing } from '@/config/pricing';
import { generalFaqs } from '@/content/services';
import { ButtonLink, CheckList, Eyebrow, FaqList, JsonLd, KnockMark, SectionHeader, Arrow } from '@/components/ui';
import { EntryIllustration, ServiceIllustration } from '@/components/illustrations';
import { CtaBand, Distinctions, IncludedList, PriceTable, ProcessSteps } from '@/components/sections';
import { AreaLegend, AreaPlot } from '@/components/AreaPlot';
import { websiteSchema } from '@/lib/schema';

export const metadata = pageMetadata({
  title: 'Knock Twice Security Systems | Camera, Alarm & Doorbell Installation in Toronto & the GTA',
  absoluteTitle: true,
  description:
    'Battery security cameras, wireless burglar alarms and video doorbells installed, set up and explained — for homeowners in Toronto, the GTA and nearby Ontario communities. Written quotes, no obligation.',
  path: '/',
});

export default function Home() {
  const cams = getService('security-camera-installation');
  const alarm = getService('wireless-alarm-installation');
  const others = enabledServices().filter((s) => !['security-camera-installation', 'wireless-alarm-installation'].includes(s.slug));
  const areas = activeLocations();
  const faqs = [...generalFaqs[0].items.slice(0, 3), ...generalFaqs[1].items.slice(0, 3)];

  return (
    <>
      <JsonLd data={websiteSchema()} />

      {/* HERO ------------------------------------------------------------ */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="wrap grid items-stretch gap-10 pt-12 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-20 lg:pb-24">
          <div className="flex flex-col justify-center">
            <Eyebrow>Toronto · the GTA · nearby Ontario</Eyebrow>
            <h1 className="mt-6 text-[2.75rem] leading-[1.04] sm:text-[3.6rem] xl:text-[4.25rem]">
              Home security cameras, alarms and doorbells — <em className="font-[450] text-brass-deep">installed properly</em>, explained clearly.
            </h1>
            <p className="mt-7 max-w-[36rem] text-[1.2rem] leading-relaxed text-muted">
              Knock Twice installs battery cameras, wireless burglar alarms and video doorbells for homeowners in Toronto, the GTA and nearby communities — including equipment you already own. You get a written quote first, careful work, and a walkthrough until you’re comfortable.
            </p>
            <div className="mt-9 flex flex-col gap-3 xs:flex-row">
              <ButtonLink href="/request-an-estimate">Request an estimate</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore our services
              </ButtonLink>
            </div>
            <ul className="mt-10 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-[0.98rem] sm:grid-cols-3">
              {['Written, itemised quotes', 'Your own equipment welcome', 'We never ask for your codes'].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <KnockMark className="mt-[0.45rem] h-[0.95rem] w-auto flex-none text-brass" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="on-dark relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-ink px-6 pt-8 text-ivory sm:px-10">
            <div className="max-w-xs">
              <p className="text-[0.8rem] font-bold uppercase tracking-[0.2em] text-brass-light">At your door</p>
              <p className="mt-3 font-serif text-[1.35rem] leading-snug text-muted-dark">
                A doorbell where it sees faces. A camera where it sees the step. A walkthrough before we leave.
              </p>
            </div>
            <EntryIllustration className="relative mx-auto mt-6 h-auto w-full max-w-[28rem]" />
          </div>
        </div>
      </section>

      {/* SERVICES ---------------------------------------------------------- */}
      <section className="py-20 lg:py-28" aria-labelledby="what-we-install">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
            <SectionHeader id="what-we-install" eyebrow="What we install" title="Cameras that see what matters. Alarms that tell you when it counts." />
            <p className="max-w-xl text-[1.1rem] text-muted lg:justify-self-end">
              We focus on battery and wireless equipment for houses, townhomes and condos — the kind you can install without opening walls — and we take the time to set it up well.
            </p>
          </div>

          <div className="mt-14 grid gap-px bg-line md:grid-cols-2">
            {[cams, alarm].filter(Boolean).map((s, i) => (
              <article key={s!.slug} className="group relative flex flex-col bg-ivory p-8 sm:p-10">
                <ServiceIllustration name={i === 0 ? 'camera' : 'alarm'} className="h-36 w-auto self-start text-ink" />
                <h3 className="mt-8 text-[2rem]">
                  <Link href={serviceHref(s!.slug)} className="after:absolute after:inset-0 hover:text-brass-deep">
                    {s!.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-md text-muted">{s!.short}</p>
                <CheckList
                  className="mt-6 text-[0.98rem]"
                  items={
                    i === 0
                      ? ['Placement planned with you', 'Wi-Fi checked at every spot', 'Motion zones and alerts tuned']
                      : ['Panel, keypad, contacts and motion sensors', 'Every zone tested with you', 'You set your own codes']
                  }
                />
                <span className="mt-8 inline-flex items-center gap-2 font-bold text-brass-deep">
                  Learn more <Arrow />
                </span>
              </article>
            ))}
          </div>

          <ul className="mt-px border-b border-line">
            {others.map((s) => (
              <li key={s.slug} className="border-t border-line">
                <Link href={serviceHref(s.slug)} className="group grid gap-2 py-7 sm:grid-cols-[1fr_1.4fr_auto] sm:items-center sm:gap-10">
                  <span className="font-serif text-[1.6rem] leading-tight group-hover:text-brass-deep">{s.name}</span>
                  <span className="text-muted">{s.short}</span>
                  <Arrow className="hidden transition-transform group-hover:translate-x-1 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CUSTOMER-OWNED EQUIPMENT ------------------------------------------- */}
      <section className="on-dark bg-ink text-ivory" aria-labelledby="own-equipment">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:py-28">
          <div className="order-2 lg:order-1">
            <div className="doorframe text-brass-light">
              <ServiceIllustration name="toolkit" className="h-auto w-full max-w-[22rem] text-ivory" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Eyebrow>Already bought it?</Eyebrow>
            <h2 id="own-equipment" className="mt-4 text-[2.2rem] sm:text-[2.9rem]">
              We install equipment you already own.
            </h2>
            <p className="mt-5 max-w-xl text-[1.1rem] text-muted-dark">
              A camera kit from the hardware store. An alarm system ordered online. A doorbell that was a gift. Plenty of good equipment sits in its box because installing it is a job in itself. Tell us the brand and model — we’ll confirm it’s compatible before we come, then install, connect and test it like anything else.
            </p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                ['Same labour price', 'Our prices are for labour, so supplying your own equipment costs you nothing extra.'],
                ['Honest compatibility', 'If something won’t work well where you want it, we tell you before the visit.'],
                ['Your accounts', 'Apps and accounts stay in your name. You enter your own passwords.'],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-line-dark pt-4">
                  <dt className="font-bold">{t}</dt>
                  <dd className="mt-2 text-[0.95rem] text-muted-dark">{d}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={serviceHref('customer-owned-equipment-installation')} className="mt-10">
              Installing your own equipment
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* PROCESS ------------------------------------------------------------ */}
      <section className="py-20 lg:py-28" aria-labelledby="how-it-works">
        <div className="wrap">
          <SectionHeader id="how-it-works" eyebrow="How it works" title="Four steps. No surprises." intro="A documented process, so you always know what happens next and what it will cost." />
          <div className="mt-12">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* DISTINCTIONS ------------------------------------------------------- */}
      <section className="border-y border-line bg-paper py-20 lg:py-28" aria-labelledby="distinctions">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              id="distinctions"
              eyebrow="Plain language"
              title="Cameras, alarms, subscriptions and monitoring are different things."
              intro="Knowing the difference is the easiest way to avoid paying for something you don’t need."
            />
            <Link href="/resources" className="link mt-6 inline-block font-bold">
              Read our advice articles
            </Link>
          </div>
          <Distinctions />
        </div>
      </section>

      {/* PRICING + INCLUDED ------------------------------------------------- */}
      <section className="py-20 lg:py-28" aria-labelledby="pricing-preview">
        <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeader
              id="pricing-preview"
              eyebrow="Pricing"
              title="Clear labour pricing. Equipment listed separately."
              intro={
                pricing.published
                  ? 'Provisional labour prices for common jobs. They exclude equipment and tax, and assume ordinary access and mounting surfaces.'
                  : 'Every quote separates labour from equipment and states its assumptions up front.'
              }
            />
            <div className="mt-10">
              <PriceTable keys={['cameras', 'doorbell', 'alarm']} />
            </div>
            <Link href="/pricing" className="link mt-6 inline-block font-bold">
              Pricing, assumptions and exclusions
            </Link>
          </div>
          <aside className="border-t-2 border-ink pt-8 lg:mt-24" aria-labelledby="included">
            <h2 id="included" className="text-[1.75rem]">
              Every standard installation includes
            </h2>
            <IncludedList />
            <p className="mt-6 text-[0.95rem] text-muted">
              Not included: equipment, wiring or electrical work, repairs, special materials, subscriptions and any travel charge — all of which are stated in your quote.
            </p>
          </aside>
        </div>
      </section>

      {/* SERVICE AREAS ------------------------------------------------------ */}
      <section className="border-t border-line bg-paper py-20 lg:py-28" aria-labelledby="where-we-work">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <SectionHeader
              id="where-we-work"
              eyebrow="Where we work"
              title="Toronto, the GTA, and a little beyond."
              intro="We serve the City of Toronto and the regions of Peel, York, Durham and Halton, plus nearby communities in Simcoe County and Hamilton. Appointment availability and any travel charge are confirmed with your quote."
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {regionOrder.map((r) => {
                const list = areas.filter((a) => a.region === r);
                if (!list.length) return null;
                return (
                  <div key={r}>
                    <h3 className="font-sans text-[0.85rem] font-bold uppercase tracking-[0.16em] text-brass-deep">
                      {r === 'Simcoe County area' ? 'Simcoe County area (not GTA)' : r === 'City of Hamilton' ? 'Hamilton (not GTA)' : r}
                    </h3>
                    <p className="mt-2 text-[0.98rem] leading-relaxed">
                      {list.map((a, i) => (
                        <span key={a.slug}>
                          <Link href={locationHref(a.slug)} className="link">
                            {a.name}
                          </Link>
                          {i < list.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </p>
                  </div>
                );
              })}
            </div>
            <ButtonLink href="/service-areas" variant="secondary" className="mt-10">
              All service areas
            </ButtonLink>
          </div>
          <figure>
            <AreaPlot className="h-auto w-full text-ink" />
            <figcaption className="mt-4">
              <AreaLegend />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ ---------------------------------------------------------------- */}
      <section className="py-20 lg:py-28" aria-labelledby="home-faq">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <SectionHeader id="home-faq" eyebrow="Questions" title="Good questions to ask before you book." />
            <Link href="/faq" className="link mt-6 inline-block font-bold">
              All frequently asked questions
            </Link>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
