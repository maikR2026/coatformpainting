import Link from 'next/link';
import type { ReactNode } from 'react';
import { breadcrumbSchema, jsonLdString } from '@/lib/schema';

/** The doorway-and-two-knocks mark from the logo, used as a small motif. */
export function KnockMark({ className = '', animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 34 42" className={className} aria-hidden="true" focusable="false">
      <path d="M0 8 L34 0 L34 4 L6.5 10.6 L6.5 42 L0 42 Z" fill="currentColor" />
      <path className={animated ? 'knock-stroke' : undefined} d="M10.5 22.5 L21 14.5 L23.2 18.8 L11.6 25.2 Z" fill="currentColor" />
      <path className={animated ? 'knock-stroke' : undefined} d="M11 28.6 L23.6 28.6 L23 32.6 L11.4 31.4 Z" fill="currentColor" />
    </svg>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      <KnockMark className="h-[1rem] w-auto" />
      {children}
    </p>
  );
}

export function Arrow({ className = 'btn-arrow' }: { className?: string }) {
  return (
    <svg className={className} width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" focusable="false">
      <path d="M0 6h16M11 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'brass';
  className?: string;
}) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: 'Home', path: '/' }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-[0.9rem]">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((it, i) => {
            const last = i === all.length - 1;
            return (
              <li key={it.path} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className="opacity-80">
                    {it.name}
                  </span>
                ) : (
                  <>
                    <Link href={it.path} className="link">
                      {it.name}
                    </Link>
                    <span aria-hidden="true" className="opacity-50">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  id,
  as: H = 'h2',
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <H id={id} className={`mt-4 ${H === 'h1' ? 'text-[2.6rem] sm:text-[3.4rem]' : 'text-[2.1rem] sm:text-[2.7rem]'}`}>
        {title}
      </H>
      {intro && <div className="mt-5 text-[1.12rem] text-muted [.on-dark_&]:text-muted-dark">{intro}</div>}
    </div>
  );
}

export function CheckList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <svg className="mt-[0.4rem] h-3.5 w-4 flex-none text-brass" viewBox="0 0 16 13" aria-hidden="true" focusable="false">
            <path d="M1 7l4.5 4.5L15 1.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function DashList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.85rem] h-[2px] w-3 flex-none bg-current opacity-50" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ items, headingLevel = 3 }: { items: { q: string; a: string }[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="faq group border-b border-line">
          <summary className="flex min-h-[3.5rem] items-center justify-between gap-6 py-5 hover:text-brass-deep">
            <H className="font-sans text-[1.08rem] font-bold leading-snug tracking-normal">{f.q}</H>
            <span className="faq-icon flex h-8 w-8 flex-none items-center justify-center rounded-full border border-current" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 12 12">
                <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
