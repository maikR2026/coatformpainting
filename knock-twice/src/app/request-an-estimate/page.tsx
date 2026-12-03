import { pageMetadata } from '@/lib/seo';
import { business } from '@/config/business';
import { optionalServices } from '@/config/services';
import { areaOptions, options } from '@/lib/estimateOptions';
import { emailConfigured } from '@/lib/email';
import { ESTIMATE_CONFIRMATION } from '@/content/estimateCopy';
import { Breadcrumbs, CheckList, Eyebrow } from '@/components/ui';
import { EstimateForm, type FormOptions } from '@/components/EstimateForm';

export const metadata = pageMetadata({
  title: 'Request an Estimate',
  description:
    'Request a no-obligation estimate for security camera, wireless alarm or video doorbell installation in Toronto, the GTA and nearby communities. Takes a few minutes.',
  path: '/request-an-estimate',
});

export default function RequestEstimatePage() {
  const opts: FormOptions = {
    areas: areaOptions(),
    services: [...options.services],
    cameraCount: [...options.cameraCount],
    sensorCount: [...options.sensorCount],
    ownsEquipment: [...options.ownsEquipment],
    propertyType: [...options.propertyType],
    storeys: [...options.storeys],
    timing: [...options.timing],
    budget: [...options.budget],
    preferredContact: [...options.preferredContact],
    monitoring: optionalServices.professionalMonitoring.enabled ? [...options.monitoring] : null,
    marketing: optionalServices.marketingEmails.enabled,
  };
  const deliveryReady = emailConfigured();

  return (
    <section>
      <div className="wrap pt-8 pb-24">
        <Breadcrumbs items={[{ name: 'Request an estimate', path: '/request-an-estimate' }]} />
        <div className="mt-10 grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <Eyebrow>Request an estimate</Eyebrow>
            <h1 className="mt-5 text-[2.5rem] leading-[1.05] sm:text-[3.2rem]">Tell us what you need.</h1>
            <p className="mt-5 max-w-2xl text-[1.12rem] text-muted">
              A few quick questions, about five minutes. “Not sure” is always a fine answer — that’s what we’re here for. Sending this doesn’t commit you to anything.
            </p>
            {!deliveryReady && (
              <div className="mt-8 border-l-4 border-alert bg-[#fbeeea] p-5" role="note">
                <p className="font-bold">Online requests are being set up.</p>
                <p className="mt-1">
                  If the form can’t send your request, it will tell you — nothing is lost. You can always email{' '}
                  <a className="link font-bold" href={`mailto:${business.email}`}>
                    {business.email}
                  </a>{' '}
                  instead.
                </p>
              </div>
            )}
            <div className="mt-10">
              <EstimateForm
                opts={opts}
                email={business.email}
                confirmation={ESTIMATE_CONFIRMATION}
                responseStatement={business.responseStatement}
                hoursNote={business.hours ? 'We reply during the business hours listed on our contact page.' : 'We reply during business hours.'}
              />
            </div>
          </div>
          <aside className="lg:pt-24" aria-labelledby="next">
            <div className="border-t-2 border-ink pt-6 lg:sticky lg:top-28">
              <h2 id="next" className="text-[1.6rem]">
                What happens next
              </h2>
              <ol className="mt-5 space-y-4">
                {['We read your request and contact you during business hours.', 'We may ask for photos, or suggest a short site visit.', 'You receive a written, itemised quote.', 'You decide. Nothing is booked until you accept.'].map((t, i) => (
                  <li key={t} className="grid grid-cols-[1.75rem_1fr] gap-2">
                    <span className="font-serif text-[1.3rem] leading-tight text-brass-deep" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
              <h2 className="mt-10 text-[1.3rem]">Good to know</h2>
              <CheckList
                className="mt-4 text-[0.98rem]"
                items={['We install equipment you already own', 'Labour is priced separately from equipment', 'We never ask for alarm codes or passwords']}
              />
              <p className="mt-8 text-[0.95rem] text-muted">
                Prefer email?{' '}
                <a className="link" href={`mailto:${business.email}`}>
                  {business.email}
                </a>
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
