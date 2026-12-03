import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { generalFaqs, serviceContent } from '@/content/services';
import { enabledServices, serviceHref } from '@/config/services';
import { Breadcrumbs, FaqList, SectionHeader } from '@/components/ui';
import { CtaBand } from '@/components/sections';

export const metadata = pageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers about security camera, wireless alarm and video doorbell installation: quotes, equipment, subscriptions, monitoring, outages, preparation and service areas.',
  path: '/faq',
});

export default function FaqPage() {
  const groups: { group: string; items: { q: string; a: string }[]; href?: string }[] = [
    ...generalFaqs,
    ...enabledServices().map((s) => ({ group: s.name, items: serviceContent[s.slug].faqs, href: serviceHref(s.slug) })),
  ];
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-8 pb-14">
          <Breadcrumbs items={[{ name: 'FAQ', path: '/faq' }]} />
          <SectionHeader as="h1" className="mt-10" eyebrow="FAQ" title="Frequently asked questions" intro="Straight answers. If yours isn’t here, email us — no question is too basic." />
          <nav aria-label="FAQ topics" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {groups.map((g, i) => (
                <li key={g.group}>
                  <a href={`#faq-${i}`} className="inline-flex min-h-[2.75rem] items-center border border-line bg-paper px-4 hover:border-ink">
                    {g.group}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <div className="wrap py-10">
        {groups.map((g, i) => (
          <section key={g.group} id={`faq-${i}`} aria-labelledby={`faq-${i}-h`} className="grid scroll-mt-28 gap-6 py-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-12">
            <div>
              <h2 id={`faq-${i}-h`} className="text-[1.9rem]">
                {g.group}
              </h2>
              {g.href && (
                <Link href={g.href} className="link mt-3 inline-block">
                  About this service
                </Link>
              )}
            </div>
            <FaqList items={g.items} />
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
