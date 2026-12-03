import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { activeLocations, locationHref, regionDescriptions, regionOrder, torontoCommunities } from '@/config/locations';
import { Breadcrumbs, SectionHeader } from '@/components/ui';
import { AreaLegend, AreaPlot } from '@/components/AreaPlot';
import { CtaBand } from '@/components/sections';

export const metadata = pageMetadata({
  title: 'Service Areas: Toronto, the GTA & Nearby Communities',
  description:
    'Where Knock Twice installs security cameras, wireless alarms and video doorbells: Toronto, Peel, York, Durham and Halton regions, plus Barrie, Innisfil, Orillia, Hamilton and other nearby communities.',
  path: '/service-areas',
});

export default function ServiceAreasPage() {
  const areas = activeLocations();
  const gta = regionOrder.filter((r) => areas.some((a) => a.region === r && a.group === 'gta'));
  const nearby = regionOrder.filter((r) => areas.some((a) => a.region === r && a.group === 'nearby'));

  const block = (r: (typeof regionOrder)[number]) => {
    const list = areas.filter((a) => a.region === r);
    return (
      <section key={r} aria-labelledby={`r-${r}`} className="border-t border-line py-8">
        <div className="grid gap-4 md:grid-cols-[1fr_1.6fr] md:gap-10">
          <div>
            <h3 id={`r-${r}`} className="text-[1.6rem]">
              {r}
            </h3>
            <p className="mt-2 text-[0.95rem] text-muted">{regionDescriptions[r]}</p>
          </div>
          <ul className="grid content-start gap-x-6 gap-y-1 xs:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => (
              <li key={a.slug}>
                <Link href={locationHref(a.slug)} className="group flex min-h-[2.75rem] items-center justify-between gap-2 border-b border-line font-bold hover:text-brass-deep">
                  <span>
                    {a.name}
                    <span className="sr-only">, {a.kind.toLowerCase()}</span>
                  </span>
                  <span aria-hidden="true" className="text-[0.8rem] font-normal text-muted">
                    {a.kind}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  };

  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-8 pb-16">
          <Breadcrumbs items={[{ name: 'Service areas', path: '/service-areas' }]} />
          <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <SectionHeader as="h1" eyebrow="Service areas" title="Where we install" />
              <div className="mt-6 space-y-4 text-[1.1rem] text-muted">
                <p>
                  We travel to homes across the City of Toronto and the four regions that, with Toronto, make up the Greater Toronto Area: Peel, York, Durham and Halton. We also serve nearby communities outside the GTA in the Simcoe County area and the City of Hamilton.
                </p>
                <p>We don’t have offices or staff based in each municipality. Appointment availability and any travel charge are confirmed with your written quote.</p>
              </div>
            </div>
            <figure>
              <AreaPlot labelAll={false} className="h-auto w-full text-ink" />
              <figcaption className="mt-3">
                <AreaLegend />
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="py-16" aria-labelledby="gta">
        <div className="wrap">
          <h2 id="gta" className="text-[2.2rem] sm:text-[2.6rem]">
            The Greater Toronto Area
          </h2>
          <div className="mt-8">{gta.map(block)}</div>
          <div className="border-t border-line py-8">
            <div className="grid gap-4 md:grid-cols-[1fr_1.6fr] md:gap-10">
              <div>
                <h3 className="text-[1.6rem]">Toronto communities</h3>
                <p className="mt-2 text-[0.95rem] text-muted">Former municipalities that are now part of the City of Toronto.</p>
              </div>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {torontoCommunities.map((c) => (
                  <li key={c.id}>
                    <Link href={`/service-areas/toronto#${c.id}`} className="link">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-16" aria-labelledby="nearby">
        <div className="wrap">
          <h2 id="nearby" className="text-[2.2rem] sm:text-[2.6rem]">
            Nearby communities outside the GTA
          </h2>
          <p className="mt-4 max-w-2xl text-muted">
            These communities are close to the GTA but not part of it. Barrie and Orillia are separate cities within the Simcoe County area, and Hamilton is a separate city often grouped with the GTA as the “GTHA”.
          </p>
          <div className="mt-8">{nearby.map(block)}</div>
        </div>
      </section>

      <section className="py-16" aria-labelledby="not-listed">
        <div className="wrap max-w-3xl">
          <h2 id="not-listed" className="text-[1.75rem]">
            Don’t see your community?
          </h2>
          <p className="mt-3 text-muted">
            Choose “Other / not listed” in the estimate form and include your postal code. We’ll let you know honestly whether we can help.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
