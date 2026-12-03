import { pageMetadata } from '@/lib/seo';
import { calculateLabour, formatPrice, pricing } from '@/config/pricing';
import { Breadcrumbs, ButtonLink, DashList, SectionHeader } from '@/components/ui';
import { AssumptionsGrid, CtaBand, IncludedList, PriceTable } from '@/components/sections';

export const metadata = pageMetadata({
  title: 'Pricing & Estimates',
  description:
    'How Knock Twice prices security camera, wireless alarm and video doorbell installation: labour separate from equipment, what’s included, assumptions and exclusions, and how written quotes work.',
  path: '/pricing',
});

const examples = [
  { title: 'Two cameras and a doorbell', sel: { cameras: 2, doorbell: true } },
  { title: 'Alarm starter plus two extra window sensors', sel: { alarmStarter: true, extraContactSensors: 2 } },
  { title: 'A single battery doorbell', sel: { doorbell: true } },
];

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-8 pb-16">
          <Breadcrumbs items={[{ name: 'Pricing & estimates', path: '/pricing' }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <SectionHeader as="h1" eyebrow="Pricing & estimates" title="Transparent labour pricing, and a written quote before any work." />
            <p className="text-[1.12rem] text-muted">
              We price installation labour separately from equipment, so you can compare clearly — whether you supply the equipment or not.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20" aria-labelledby="labour-prices">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <SectionHeader id="labour-prices" eyebrow="Labour" title={pricing.published ? 'Provisional labour prices' : 'Labour pricing'} />
            <p className="mt-5 text-muted">
              Prices exclude equipment and applicable tax. Standard mounting supplies, setup, testing and a walkthrough are included.
            </p>
          </div>
          <PriceTable keys={['cameras', 'doorbell', 'alarm', 'troubleshooting']} />
        </div>
      </section>

      {pricing.published && (
        <section className="border-y border-line bg-paper py-20" aria-labelledby="examples">
          <div className="wrap">
            <SectionHeader id="examples" eyebrow="Worked examples" title="How the numbers add up" intro="Labour only, for a single visit, assuming ordinary access and surfaces." />
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {examples.map((ex) => {
                const r = calculateLabour(ex.sel);
                return (
                  <div key={ex.title} className="border-t-2 border-ink pt-5">
                    <h3 className="font-sans text-[1.1rem] font-bold tracking-normal">{ex.title}</h3>
                    <table className="data-table mt-3 text-[0.95rem]">
                      <caption className="sr-only">{ex.title}: labour breakdown</caption>
                      <tbody>
                        {r.items.map((i) => (
                          <tr key={i.label}>
                            <th scope="row" className="font-normal">
                              {i.quantity > 1 ? `${i.quantity} × ` : ''}
                              {i.label}
                            </th>
                            <td className="text-right">{formatPrice(i.total)}</td>
                          </tr>
                        ))}
                        <tr>
                          <th scope="row">Labour total</th>
                          <td className="text-right font-serif text-[1.3rem]">{formatPrice(r.total)}</td>
                        </tr>
                      </tbody>
                    </table>
                    <p className="mt-2 text-[0.9rem] text-muted">Plus equipment and tax.</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-20" aria-labelledby="included-std">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader id="included-std" eyebrow="Included" title="What a standard installation includes" />
            <IncludedList className="mt-8" />
          </div>
          <div>
            <h2 className="text-[1.75rem]">How estimates work</h2>
            <ol className="mt-6 space-y-5">
              {[
                ['Request', 'Tell us what you need using the estimate form. It takes a few minutes.'],
                ['Clarify', 'We contact you during business hours. We may ask for photos of doors, walls or mounting spots.'],
                ['Site visit if needed', 'Some homes need a short visit before we can price accurately — for example unusual surfaces or heights.'],
                ['Written quote', 'You receive an itemised written quote with assumptions, exclusions and any travel charge. Nothing is booked until you accept it.'],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span className="font-serif text-[1.6rem] leading-none text-brass-deep" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold">{t}</p>
                    <p className="text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-l-2 border-brass pl-4 text-muted">Final pricing may require photos or a site visit.</p>
          </div>
        </div>
      </section>

      <section id="assumptions" className="border-t border-line bg-paper py-20" aria-labelledby="assumptions-title">
        <div className="wrap">
          <SectionHeader
            id="assumptions-title"
            eyebrow="Assumptions & exclusions"
            title="What our prices assume"
            intro="If your home differs from these assumptions, we’ll explain how and price it in your written quote — never as a surprise on the day."
          />
          <div className="mt-10">
            <AssumptionsGrid />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-sans text-[1.1rem] font-bold tracking-normal">Never included in labour prices</h3>
              <DashList className="mt-3 text-muted" items={['Equipment, batteries and accessories', 'Wiring and electrical work', 'Repairs to walls, trim, siding or frames', 'Special anchors or materials for unusual surfaces', 'Travel charges (stated in your quote)', 'Cloud or app subscriptions and monitoring']} />
            </div>
            <div className="self-end">
              <ButtonLink href="/request-an-estimate">Request an estimate</ButtonLink>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
