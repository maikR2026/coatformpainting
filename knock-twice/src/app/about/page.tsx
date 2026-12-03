import { pageMetadata } from '@/lib/seo';
import { business } from '@/config/business';
import { optionalServices } from '@/config/services';
import { Breadcrumbs, ButtonLink, DashList, Eyebrow, KnockMark, SectionHeader } from '@/components/ui';
import { CtaBand, ProcessSteps } from '@/components/sections';

export const metadata = pageMetadata({
  title: 'About Knock Twice',
  description:
    'Knock Twice Security Systems is a new residential installer for Toronto, the GTA and nearby communities. How we work: clear scope, written quotes, careful installs and plain-language walkthroughs.',
  path: '/about',
});

const principles = [
  ['Scope before price', 'You’ll know exactly what is and isn’t included, in writing, before you agree to anything.'],
  ['Your equipment is welcome', 'We install what suits your home — including what you already bought — and tell you honestly when something won’t work well.'],
  ['Plain language', 'No jargon, no pressure and no fear-based selling. If a question seems basic, it’s a good question.'],
  ['Your privacy, your codes', 'Accounts stay in your name. You set your own codes and passwords; we never ask for them.'],
  ['Done properly', 'Level mounts, sensible heights, tested connections and a tidy finish — then a walkthrough until you’re comfortable.'],
];

export default function AboutPage() {
  const notOffered = [optionalServices.professionalMonitoring, optionalServices.wiredCameras, optionalServices.electricalWork].filter((s) => !s.enabled).map((s) => s.label.toLowerCase());
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap pt-8 pb-16 lg:pb-24">
          <Breadcrumbs items={[{ name: 'About', path: '/about' }]} />
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <Eyebrow>About us</Eyebrow>
              <h1 className="mt-5 text-[2.6rem] leading-[1.05] sm:text-[3.6rem]">A considerate way to make your home more secure.</h1>
            </div>
            <p className="text-[1.15rem] text-muted">
              {business.name} is a new residential installation business serving {business.regionSummary}. We install cameras, wireless alarms and video doorbells — and we explain them properly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20" aria-labelledby="name">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="doorframe">
            <h2 id="name" className="text-[2rem] sm:text-[2.4rem]">
              Why “Knock Twice”?
            </h2>
          </div>
          <div className="prose-body text-[1.1rem]">
            <p>
              A knock at the door is a small courtesy: it announces you, and it asks permission. The second knock is the careful one — the check that makes sure.
            </p>
            <p>
              That’s how we want to work. We arrive as guests in your home, ask before we drill, and double-check every device before we leave. Security should feel calm and understandable, not intimidating.
            </p>
            {business.founder && (
              <p>
                <strong>{business.founder.name}</strong>, {business.founder.role}. {business.founder.bio}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-paper py-20" aria-labelledby="principles">
        <div className="wrap">
          <SectionHeader id="principles" eyebrow="How we work" title="Five things you can expect" />
          <ol className="mt-10 grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {principles.map(([t, d]) => (
              <li key={t} className="border-t-2 border-ink py-6">
                <h3 className="flex items-center gap-3 font-serif text-[1.5rem]">
                  <KnockMark className="h-[1.05rem] w-auto flex-none text-brass" />
                  {t}
                </h3>
                <p className="mt-2 text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20" aria-labelledby="scope">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="scope" className="text-[2rem]">
              What we do
            </h2>
            <DashList
              className="mt-6"
              items={[
                'Battery and wireless security camera installation and setup',
                'Wireless burglar alarms: panels, keypads, door/window contacts and motion sensors',
                'Battery video doorbell installation',
                'Installation of compatible equipment you already own',
                'Troubleshooting, reconfiguration and training',
              ]}
            />
          </div>
          {notOffered.length > 0 && (
            <div>
              <h2 className="text-[2rem]">What we don’t do (yet)</h2>
              <p className="mt-6 text-muted">To keep things clear, we don’t currently offer {notOffered.join(', ')}. If that changes, this page will say so.</p>
              {business.insurance && <p className="mt-6">{business.insurance}</p>}
              {business.credentials.length > 0 && <DashList className="mt-4" items={business.credentials} />}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-line py-20" aria-labelledby="about-process">
        <div className="wrap">
          <SectionHeader id="about-process" eyebrow="Our process" title="Documented, step by step" />
          <div className="mt-10">
            <ProcessSteps />
          </div>
          <ButtonLink href="/contact" variant="secondary" className="mt-10">
            Contact us
          </ButtonLink>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
