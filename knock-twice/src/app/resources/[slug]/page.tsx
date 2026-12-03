import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { articleSchema } from '@/lib/schema';
import { articles, getArticle, type ArticleBlock } from '@/content/articles';
import { getService, serviceHref } from '@/config/services';
import { Breadcrumbs, DashList, Eyebrow, JsonLd, KnockMark, Arrow } from '@/components/ui';
import { CtaBand } from '@/components/sections';

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.description, path: `/resources/${a.slug}`, type: 'article', publishedTime: a.published, modifiedTime: a.updated });
}

function Block({ b }: { b: ArticleBlock }) {
  switch (b.type) {
    case 'p':
      return <p className="mt-5">{b.text}</p>;
    case 'h2':
      return <h2 className="mt-14 text-[1.9rem]">{b.text}</h2>;
    case 'list':
      return <DashList className="mt-5" items={b.items} />;
    case 'note':
      return (
        <aside className="my-8 flex gap-4 border-l-2 border-brass bg-paper p-5 text-[1rem]">
          <KnockMark className="mt-1 h-4 w-auto flex-none text-brass" />
          <p>{b.text}</p>
        </aside>
      );
    case 'compare':
      return (
        <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table (scrolls horizontally)">
          <table className="data-table min-w-[36rem] text-[0.98rem]">
            <thead>
              <tr>
                {b.headers.map((h, i) => (
                  <th key={i} scope="col">
                    {h || <span className="sr-only">Aspect</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row" className="font-bold">
                    {r[0]}
                  </th>
                  <td>{r[1]}</td>
                  <td>{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const path = `/resources/${a.slug}`;
  const more = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={articleSchema({ title: a.title, description: a.description, path, published: a.published, updated: a.updated })} />
      <article>
        <header className="border-b border-line">
          <div className="wrap pt-8 pb-14">
            <Breadcrumbs items={[{ name: 'Advice & resources', path: '/resources' }, { name: a.title, path }]} />
            <div className="mt-10 max-w-4xl">
              <Eyebrow>{a.topic}</Eyebrow>
              <h1 className="mt-5 text-[2.4rem] leading-[1.08] sm:text-[3.2rem]">{a.title}</h1>
              <p className="mt-5 text-[1.2rem] text-muted">{a.summary}</p>
              <p className="mt-5 text-[0.95rem] text-muted">
                By {`Knock Twice Security Systems`} · <time dateTime={a.published}>{fmt(a.published)}</time> · {a.readingMinutes} min read
              </p>
            </div>
          </div>
        </header>
        <div className="wrap grid gap-14 py-16 lg:grid-cols-[minmax(0,42rem)_1fr]">
          <div className="text-[1.08rem] leading-[1.75]">
            {a.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
            <p className="mt-12 border-t border-line pt-6 text-[0.95rem] text-muted">
              This article is general information, not advice for your specific equipment or home. Always follow the manufacturer’s instructions.
            </p>
          </div>
          <aside className="space-y-10 lg:pt-4">
            <div className="border-t-2 border-ink pt-5">
              <h2 className="font-sans text-[0.85rem] font-bold uppercase tracking-[0.16em] text-muted">Related services</h2>
              <ul className="mt-4 space-y-3">
                {a.related.map((r) => {
                  const s = getService(r);
                  return s ? (
                    <li key={r}>
                      <Link href={serviceHref(s.slug)} className="group inline-flex items-center gap-2 font-bold hover:text-brass-deep">
                        {s.name} <Arrow className="transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
            <div className="border-t border-line pt-5">
              <h2 className="font-sans text-[0.85rem] font-bold uppercase tracking-[0.16em] text-muted">More advice</h2>
              <ul className="mt-4 space-y-3">
                {more.map((m) => (
                  <li key={m.slug}>
                    <Link href={`/resources/${m.slug}`} className="link">
                      {m.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
