import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { enabledServices, optionalServices, serviceHref } from '@/config/services';
import { serviceContent } from '@/content/services';
import { Breadcrumbs, ButtonLink, DashList, Eyebrow, SectionHeader, Arrow } from '@/components/ui';
import { ServiceIllustration } from '@/components/illustrations';
import { CtaBand, Distinctions, ProcessSteps } from '@/components/sections';

export const metadata = pageMetadata({
  title: 'Home Security Installation Services',
  description:
    'Security camera, wireless alarm and video doorbell installation, installation of equipment you own, and troubleshooting — for homes in Toronto, the GTA and nearby communities.',
  path: '/services',
});

export default function ServicesPage() {
  const services = enabledServices();
  const notOffered = [optionalServices.wiredCameras, optionalServices.professionalMonitoring, optionalServices.electricalWork].filter((s) => !s.enabled);
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-8 pb-16 lg:pb-20">
          <Breadcrumbs items={[{ name: 'Services', path: '/services' }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <SectionHeader as="h1" eyebrow="Services" title="Residential security, installed with care." />
            <p className="text-[1.15rem] text-muted">
              Five focused services for homeowners. Each one includes careful mounting, setup on your phone, testing and a walkthrough — and nothing you didn’t ask for.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Our services">
        <div className="wrap">
          {services.map((s, i) => {
            const c = serviceContent[s.slug];
            return (
              <article key={s.slug} className="grid gap-8 border-b border-line py-14 md:grid-cols-[auto_1fr_1fr] md:gap-12 lg:py-16">
                <span className="font-serif text-[1.1rem] text-brass-deep" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <ServiceIllustration name={c.illustration} className="mb-6 h-24 w-auto text-ink" />
                  <h2 className="text-[2rem] sm:text-[2.3rem]">
                    <Link href={serviceHref(s.slug)} className="hover:text-brass-deep">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="mt-4 max-w-lg text-[1.08rem] text-muted">{c.lead}</p>
                </div>
                <div className="md:pt-2">
                  <h3 className="font-sans text-[0.85rem] font-bold uppercase tracking-[0.16em] text-muted">A good fit if</h3>
                  <DashList className="mt-4" items={c.whoFor} />
                  <Link href={serviceHref(s.slug)} className="mt-8 inline-flex items-center gap-2 font-bold link">
                    {s.navLabel}: details <Arrow />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {notOffered.length > 0 && (
        <section className="py-16" aria-labelledby="not-offered">
          <div className="wrap grid gap-6 md:grid-cols-[1fr_2fr]">
            <h2 id="not-offered" className="text-[1.6rem]">
              What we don’t currently offer
            </h2>
            <div>
              <p className="text-muted">We’d rather be clear than stretch. At the moment we do not provide:</p>
              <DashList className="mt-4" items={notOffered.map((s) => s.label)} />
            </div>
          </div>
        </section>
      )}

      <section className="border-y border-line bg-paper py-20" aria-labelledby="svc-distinctions">
        <div className="wrap">
          <SectionHeader id="svc-distinctions" eyebrow="Know the difference" title="Which one do you actually need?" />
          <div className="mt-10">
            <Distinctions />
          </div>
        </div>
      </section>

      <section className="py-20" aria-labelledby="svc-process">
        <div className="wrap">
          <SectionHeader id="svc-process" eyebrow="Our process" title="From first message to walkthrough" />
          <div className="mt-10">
            <ProcessSteps />
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/request-an-estimate">Request an estimate</ButtonLink>
            <ButtonLink href="/pricing" variant="secondary">
              How pricing works
            </ButtonLink>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
