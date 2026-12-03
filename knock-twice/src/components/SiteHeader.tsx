'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Arrow } from './ui';

export type NavService = { href: string; label: string; short: string };

const primary = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/service-areas', label: 'Service areas' },
  { href: '/resources', label: 'Advice' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function SiteHeader({ services }: { services: NavService[] }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesBtn = useRef<HTMLButtonElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const servicesId = useId();
  const mobileId = useId();

  // Close menus when the route changes (render-time reset avoids an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesBtn.current?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (servicesOpen && servicesRef.current && !servicesRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [servicesOpen, menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur-sm supports-[backdrop-filter]:bg-ivory/90">
      <div className="wrap flex h-[4.75rem] items-center justify-between gap-6">
        <Link href="/" className="flex-none" aria-label="Knock Twice Security Systems — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/lockup-dark.webp" alt="" width={720} height={115} className="h-[2.1rem] w-auto sm:h-[2.35rem]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <div ref={servicesRef} className="relative">
            <button
              ref={servicesBtn}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={servicesId}
              onClick={() => setServicesOpen((v) => !v)}
              className={`flex min-h-[2.75rem] items-center gap-2 px-3 font-bold hover:text-brass-deep ${isActive('/services') ? 'text-brass-deep' : ''}`}
            >
              Services
              <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true" className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}>
                <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
            <div
              id={servicesId}
              hidden={!servicesOpen}
              className="absolute left-1/2 top-full mt-3 w-[34rem] -translate-x-1/2 border border-line bg-ivory p-3 shadow-[0_24px_60px_-20px_rgba(29,27,25,0.35)]"
            >
              <ul className="grid gap-1">
                {services.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="group block rounded-[2px] px-4 py-3 hover:bg-paper">
                      <span className="flex items-center justify-between font-bold group-hover:text-brass-deep">
                        {s.label}
                        <Arrow className="opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                      <span className="mt-0.5 block text-[0.92rem] leading-snug text-muted">{s.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/services" className="mt-2 block border-t border-line px-4 pt-3 pb-1 font-bold link">
                All services overview
              </Link>
            </div>
          </div>
          {primary.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={isActive(p.href) ? 'page' : undefined}
              className={`flex min-h-[2.75rem] items-center px-3 font-bold hover:text-brass-deep ${isActive(p.href) ? 'text-brass-deep' : ''}`}
            >
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/request-an-estimate" className="btn btn-primary hidden !min-h-[2.75rem] !px-5 sm:inline-flex">
            Request an estimate
          </Link>
          <button
            ref={menuBtn}
            type="button"
            className="flex min-h-[2.75rem] items-center gap-2 border border-ink px-3.5 font-bold lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={mobileId}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
              {menuOpen ? <path d="M2 1l14 12M16 1L2 13" stroke="currentColor" strokeWidth="1.8" /> : <path d="M0 2h18M0 7h18M0 12h18" stroke="currentColor" strokeWidth="1.8" />}
            </svg>
          </button>
        </div>
      </div>

      <div id={mobileId} hidden={!menuOpen} className="max-h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-line bg-ivory lg:hidden">
        <nav aria-label="Mobile" className="wrap py-6">
          <p className="eyebrow">Services</p>
          <ul className="mt-3 grid gap-1">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="flex min-h-[3rem] items-center border-b border-line text-[1.1rem] font-bold">
                  {s.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="flex min-h-[3rem] items-center border-b border-line text-[1.1rem] link">
                All services
              </Link>
            </li>
          </ul>
          <ul className="mt-6 grid gap-1">
            {primary.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="flex min-h-[3rem] items-center border-b border-line text-[1.1rem] font-bold">
                  {p.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/faq" className="flex min-h-[3rem] items-center border-b border-line text-[1.1rem] font-bold">
                FAQ
              </Link>
            </li>
          </ul>
          <Link href="/request-an-estimate" className="btn btn-primary mt-8 w-full">
            Request an estimate
            <Arrow />
          </Link>
        </nav>
      </div>
    </header>
  );
}
