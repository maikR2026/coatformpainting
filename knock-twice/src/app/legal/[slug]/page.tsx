import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { business } from '@/config/business';
import { getLegalPage, legalPages } from '@/content/legal';
import { privacySettings } from '@/config/privacy';
import { Breadcrumbs, DashList } from '@/components/ui';

export const dynamicParams = false;
export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getLegalPage(slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.description, path: `/legal/${p.slug}`, noindex: !business.legalPagesReviewed });
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getLegalPage(slug);
  if (!p) notFound();
  return (
    <div className="wrap pt-8 pb-24">
      <Breadcrumbs items={[{ name: p.title, path: `/legal/${p.slug}` }]} />
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_minmax(0,44rem)]">
        <div>
          <h1 className="text-[2.5rem] leading-[1.05] sm:text-[3rem]">{p.title}</h1>
          <p className="mt-4 text-[0.95rem] text-muted">Last updated {privacySettings.lastUpdated}</p>
          <nav aria-label="Other policies" className="mt-8 hidden lg:block">
            <ul className="space-y-2 text-[0.95rem]">
              {legalPages.map((o) => (
                <li key={o.slug}>
                  <a href={`/legal/${o.slug}`} className={o.slug === p.slug ? 'font-bold' : 'link'} aria-current={o.slug === p.slug ? 'page' : undefined}>
                    {o.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="text-[1.05rem]">
          {!business.legalPagesReviewed && (
            <div className="mb-10 border-l-4 border-alert bg-[#fbeeea] p-5" role="note">
              <p className="font-bold">Draft — pending business and legal review</p>
              <p className="mt-1 text-[0.98rem]">This policy is a draft prepared for review by the business owner and a qualified advisor before the website is published.</p>
            </div>
          )}
          <p className="text-[1.15rem]">{p.intro}</p>
          {p.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-[1.7rem]">{s.heading}</h2>
              {s.paragraphs?.map((t) => (
                <p key={t.slice(0, 30)} className="mt-4">
                  {t}
                </p>
              ))}
              {s.list && <DashList className="mt-4" items={s.list} />}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
