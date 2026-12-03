import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { articles } from '@/content/articles';
import { Breadcrumbs, SectionHeader, Arrow } from '@/components/ui';
import { CtaBand } from '@/components/sections';

export const metadata = pageMetadata({
  title: 'Advice & Resources for Home Security',
  description:
    'Plain-language guides for homeowners: battery vs. wired cameras, motion vs. continuous recording, outages, preparing for installation and comparing security quotes.',
  path: '/resources',
});

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

export default function ResourcesPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-8 pb-14">
          <Breadcrumbs items={[{ name: 'Advice & resources', path: '/resources' }]} />
          <SectionHeader as="h1" className="mt-10" eyebrow="Advice" title="Honest guides for homeowners" intro="Useful before you buy anything — and still useful if you never hire us. Equipment varies by model, so we point out where it matters." />
        </div>
      </section>
      <section className="py-16" aria-label="Articles">
        <div className="wrap">
          <article className="group relative grid gap-6 border-b border-line pb-14 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <div>
              <p className="text-[0.9rem] font-bold uppercase tracking-[0.16em] text-brass-deep">{lead.topic}</p>
              <h2 className="mt-3 text-[2.2rem] sm:text-[2.8rem]">
                <Link href={`/resources/${lead.slug}`} className="after:absolute after:inset-0 group-hover:text-brass-deep">
                  {lead.title}
                </Link>
              </h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-[1.1rem] text-muted">{lead.summary}</p>
              <p className="mt-4 text-[0.9rem] text-muted">
                <time dateTime={lead.published}>{fmt(lead.published)}</time> · {lead.readingMinutes} min read
              </p>
            </div>
          </article>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {rest.map((a) => (
              <li key={a.slug} className="border-b border-line">
                <article className="group relative py-10">
                  <p className="text-[0.85rem] font-bold uppercase tracking-[0.16em] text-brass-deep">{a.topic}</p>
                  <h2 className="mt-2 text-[1.75rem]">
                    <Link href={`/resources/${a.slug}`} className="after:absolute after:inset-0 group-hover:text-brass-deep">
                      {a.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-muted">{a.summary}</p>
                  <p className="mt-4 flex items-center gap-3 text-[0.9rem] text-muted">
                    {a.readingMinutes} min read <Arrow className="transition-transform group-hover:translate-x-1" />
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
