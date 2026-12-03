'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow } from './ui';

type Opt = { value: string; label: string };
export type FormOptions = {
  areas: Opt[];
  services: Opt[];
  cameraCount: Opt[];
  sensorCount: Opt[];
  ownsEquipment: Opt[];
  propertyType: Opt[];
  storeys: Opt[];
  timing: Opt[];
  budget: Opt[];
  preferredContact: Opt[];
  monitoring: Opt[] | null;
  marketing: boolean;
};

type Values = {
  services: string[];
  cameraCount: string;
  sensorCount: string;
  ownsEquipment: string;
  monitoring: string;
  area: string;
  postalCode: string;
  propertyType: string;
  storeys: string;
  timing: string;
  budget: string;
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  details: string;
  marketingOptIn: boolean;
};

const initial: Values = {
  services: [],
  cameraCount: '',
  sensorCount: '',
  ownsEquipment: '',
  monitoring: '',
  area: '',
  postalCode: '',
  propertyType: '',
  storeys: '',
  timing: '',
  budget: '',
  name: '',
  email: '',
  phone: '',
  preferredContact: '',
  details: '',
  marketingOptIn: false,
};

const STEPS = ['Your project', 'Your home', 'Your details', 'Review & send'];
const FIELD_STEP: Record<string, number> = {
  services: 0, cameraCount: 0, sensorCount: 0, ownsEquipment: 0, monitoring: 0,
  area: 1, postalCode: 1, propertyType: 1, storeys: 1, timing: 1, budget: 1,
  name: 2, email: 2, phone: 2, preferredContact: 2, details: 2, marketingOptIn: 2,
};
const POSTAL = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status =
  | { kind: 'editing' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'failed'; reason: 'delivery_unavailable' | 'delivery_failed' | 'network' | 'rate_limited' | 'other' };

export function EstimateForm({
  opts,
  email,
  confirmation,
  responseStatement,
  hoursNote,
}: {
  opts: FormOptions;
  email: string;
  confirmation: string;
  responseStatement: string | null;
  hoursNote: ReactNode;
}) {
  const [enhanced, setEnhanced] = useState(false);
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: 'editing' });
  const startedAt = useRef(0);
  const stepHeading = useRef<HTMLHeadingElement>(null);
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const errorSummary = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    startedAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const area = params.get('area');
    const service = params.get('service');
    // Enhance after hydration: switch from the no-JS single page to steps.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnhanced(true);
    setV((cur) => ({
      ...cur,
      area: area && opts.areas.some((a) => a.value === area) ? area : cur.area,
      services: service && opts.services.some((s) => s.value === service) ? [service] : cur.services,
    }));
  }, [opts.areas, opts.services]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    stepHeading.current?.focus();
  }, [step]);

  useEffect(() => {
    if (status.kind === 'sent' || status.kind === 'failed') resultHeading.current?.focus();
  }, [status.kind]);

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    setV((cur) => ({ ...cur, [k]: val }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }));
  };

  function validate(s: number): Record<string, string> {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!v.services.length) e.services = 'Please choose at least one option.';
      if (!v.cameraCount) e.cameraCount = 'Please choose an option — “Not sure” is fine.';
      if (!v.sensorCount) e.sensorCount = 'Please choose an option — “Not sure” is fine.';
      if (!v.ownsEquipment) e.ownsEquipment = 'Please choose an option.';
    }
    if (s === 1) {
      if (!v.area) e.area = 'Please choose your municipality.';
      if (v.area === 'other' && !v.postalCode.trim()) e.postalCode = 'Please add your postal code so we can check whether we serve your area.';
      if (v.postalCode.trim() && !POSTAL.test(v.postalCode.trim())) e.postalCode = 'Please enter a valid Canadian postal code, e.g. M4C 1B5.';
      if (!v.propertyType) e.propertyType = 'Please choose your property type.';
      if (!v.storeys) e.storeys = 'Please choose an option.';
      if (!v.timing) e.timing = 'Please choose your timing.';
    }
    if (s === 2) {
      if (v.name.trim().length < 2) e.name = 'Please enter your name.';
      if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address.';
      if (!v.preferredContact) e.preferredContact = 'Please choose how we should contact you.';
      const digits = v.phone.replace(/\D/g, '');
      if ((v.preferredContact === 'phone' || v.preferredContact === 'text') && !digits) e.phone = 'Please add a phone number so we can call or text you.';
      else if (v.phone.trim() && digits.length < 10) e.phone = 'Please enter a 10-digit phone number.';
    }
    return e;
  }

  function showErrors(e: Record<string, string>) {
    setErrors(e);
    requestAnimationFrame(() => errorSummary.current?.focus());
  }

  function next() {
    const e = validate(step);
    if (Object.keys(e).length) return showErrors(e);
    setErrors({});
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  async function submit(ev: React.FormEvent) {
    if (!enhanced) return; // let the browser post the form normally
    ev.preventDefault();
    if (step < STEPS.length - 1) return next();
    for (let s = 0; s < 3; s++) {
      const e = validate(s);
      if (Object.keys(e).length) {
        setStep(s);
        return showErrors(e);
      }
    }
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...v,
          monitoring: opts.monitoring ? v.monitoring || undefined : undefined,
          marketingOptIn: opts.marketing ? v.marketingOptIn : undefined,
          website: (document.getElementById('kt-website') as HTMLInputElement | null)?.value ?? '',
          startedAt: startedAt.current,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      if (res.ok && data.ok) return setStatus({ kind: 'sent' });
      if (data.error === 'invalid' && data.fields) {
        const first = Math.min(...Object.keys(data.fields).map((k) => FIELD_STEP[k] ?? 2));
        setStatus({ kind: 'editing' });
        setStep(first);
        return showErrors(data.fields);
      }
      const reason =
        data.error === 'delivery_unavailable' || data.error === 'delivery_failed' || data.error === 'rate_limited' ? data.error : 'other';
      setStatus({ kind: 'failed', reason });
    } catch {
      setStatus({ kind: 'failed', reason: 'network' });
    }
  }

  const label = (list: Opt[], val: string) => list.find((o) => o.value === val)?.label ?? '—';
  const summaryText = () =>
    [
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone || '—'}`,
      `Preferred contact: ${label(opts.preferredContact, v.preferredContact)}`,
      `Municipality: ${label(opts.areas, v.area)}${v.postalCode ? ` (${v.postalCode.toUpperCase()})` : ''}`,
      `Services: ${v.services.map((s) => label(opts.services, s)).join(', ')}`,
      `Cameras: ${label(opts.cameraCount, v.cameraCount)} · Door/window sensors: ${label(opts.sensorCount, v.sensorCount)}`,
      `Own equipment: ${label(opts.ownsEquipment, v.ownsEquipment)}`,
      `Property: ${label(opts.propertyType, v.propertyType)}, ${label(opts.storeys, v.storeys)}`,
      `Timing: ${label(opts.timing, v.timing)}`,
      `Budget: ${v.budget ? label(opts.budget, v.budget) : 'Not given'}`,
      `Details: ${v.details || '—'}`,
    ].join('\n');

  // ------------------------------------------------------------------ results
  if (status.kind === 'sent') {
    return (
      <div className="border-t-4 border-ok bg-paper p-8 sm:p-10" role="status">
        <h2 ref={resultHeading} tabIndex={-1} className="text-[2rem] outline-none">
          Thank you — request received.
        </h2>
        <p className="mt-4 max-w-xl text-[1.1rem]">{confirmation}</p>
        {responseStatement && <p className="mt-3 max-w-xl text-muted">{responseStatement}</p>}
        <p className="mt-6 text-muted">
          While you wait, you might find{' '}
          <Link href="/resources/preparing-for-installation" className="link">
            how to prepare for an installation
          </Link>{' '}
          useful.
        </p>
      </div>
    );
  }

  if (status.kind === 'failed') {
    const unavailable = status.reason === 'delivery_unavailable';
    return (
      <div className="border-t-4 border-alert bg-paper p-8 sm:p-10" role="alert">
        <h2 ref={resultHeading} tabIndex={-1} className="text-[2rem] outline-none">
          {status.reason === 'rate_limited' ? 'Please wait a few minutes' : 'Your request was not sent'}
        </h2>
        <p className="mt-4 max-w-xl text-[1.08rem]">
          {status.reason === 'rate_limited'
            ? 'We received several requests from your connection in a short time. Please try again later, or email us directly.'
            : unavailable
              ? 'Online requests aren’t available right now, so nothing was sent. Please email us instead — your answers are below to copy and paste.'
              : 'Something went wrong while sending, so we can’t confirm we received it. Please try again, or email us — your answers are below to copy and paste.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={`mailto:${email}?subject=${encodeURIComponent('Estimate request')}`}>
            Email {email}
          </a>
          {!unavailable && status.reason !== 'rate_limited' && (
            <button type="button" className="btn btn-secondary" onClick={() => setStatus({ kind: 'editing' })}>
              Go back and try again
            </button>
          )}
        </div>
        <label htmlFor="kt-summary" className="field-label mt-8">
          Your answers
        </label>
        <textarea id="kt-summary" readOnly className="input font-mono text-[0.9rem]" rows={12} value={summaryText()} />
      </div>
    );
  }

  // --------------------------------------------------------------------- form
  const showStep = (i: number) => !enhanced || step === i;
  const errList = Object.entries(errors).filter(([, m]) => m);

  return (
    <form action="/api/estimate" method="post" noValidate={enhanced} onSubmit={submit} aria-describedby="kt-form-note">
      {enhanced && (
        <div className="mb-8">
          <p className="text-[0.95rem] font-bold text-muted" aria-live="polite">
            Step {step + 1} of {STEPS.length}: {STEPS[step]}
          </p>
          <ol className="mt-3 grid grid-cols-4 gap-2" aria-hidden="true">
            {STEPS.map((s, i) => (
              <li key={s} className={`h-1.5 ${i <= step ? 'bg-ink' : 'bg-line'}`} />
            ))}
          </ol>
        </div>
      )}

      {enhanced && errList.length > 0 && (
        <div ref={errorSummary} tabIndex={-1} role="alert" className="mb-8 border-l-4 border-alert bg-[#fbeeea] p-5 outline-none">
          <p className="font-bold">Please check {errList.length === 1 ? 'this answer' : `these ${errList.length} answers`}:</p>
          <ul className="mt-2 list-disc pl-5">
            {errList.map(([k, m]) => (
              <li key={k}>
                <a className="link" href={`#field-${k}`}>
                  {m}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="kt-website">Leave this field empty</label>
        <input id="kt-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* STEP 1 */}
      <fieldset hidden={!showStep(0)} className="space-y-9">
        <legend className="contents">
          <StepTitle refEl={step === 0 ? stepHeading : undefined} n={1} title="What can we help with?" />
        </legend>
        <ChoiceGroup name="services" type="checkbox" legend="Services you’re interested in" hint="Choose all that apply." options={opts.services}
          value={v.services} error={errors.services}
          onChange={(val, checked) => set('services', checked ? [...v.services, val] : v.services.filter((x) => x !== val))} />
        <ChoiceGroup name="cameraCount" legend="Approximately how many cameras?" options={opts.cameraCount} value={v.cameraCount} error={errors.cameraCount} onChange={(val) => set('cameraCount', val)} columns />
        <ChoiceGroup name="sensorCount" legend="Approximately how many door or window sensors?" hint="Only relevant for alarms." options={opts.sensorCount} value={v.sensorCount} error={errors.sensorCount} onChange={(val) => set('sensorCount', val)} columns />
        <ChoiceGroup name="ownsEquipment" legend="Do you already own the equipment?" options={opts.ownsEquipment} value={v.ownsEquipment} error={errors.ownsEquipment} onChange={(val) => set('ownsEquipment', val)} columns />
        {opts.monitoring && (
          <ChoiceGroup name="monitoring" legend="Are you interested in professional monitoring?" hint="Optional." options={opts.monitoring} value={v.monitoring} onChange={(val) => set('monitoring', val)} columns />
        )}
      </fieldset>

      {/* STEP 2 */}
      <fieldset hidden={!showStep(1)} className="space-y-9">
        <legend className="contents">
          <StepTitle refEl={step === 1 ? stepHeading : undefined} n={2} title="Tell us about your home" />
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="area" label="Municipality" hint="Choose “Other” if yours isn’t listed." error={errors.area}>
            <select id="field-area" name="area" className="input" value={v.area} required aria-invalid={!!errors.area || undefined}
              aria-describedby={errors.area ? 'area-error area-hint' : 'area-hint'} onChange={(e) => set('area', e.target.value)}>
              <option value="">Select…</option>
              {opts.areas.map((a) => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </Field>
          <Field id="postalCode" label={v.area === 'other' ? 'Postal code' : 'Postal code (optional)'} hint="Helps us confirm travel. Not shared." error={errors.postalCode}>
            <input id="field-postalCode" name="postalCode" className="input uppercase" autoComplete="postal-code" inputMode="text" maxLength={7}
              value={v.postalCode} aria-invalid={!!errors.postalCode || undefined} aria-describedby={errors.postalCode ? 'postalCode-error postalCode-hint' : 'postalCode-hint'}
              onChange={(e) => set('postalCode', e.target.value)} />
          </Field>
        </div>
        <ChoiceGroup name="propertyType" legend="Property type" options={opts.propertyType} value={v.propertyType} error={errors.propertyType} onChange={(val) => set('propertyType', val)} columns />
        <ChoiceGroup name="storeys" legend="Number of storeys" options={opts.storeys} value={v.storeys} error={errors.storeys} onChange={(val) => set('storeys', val)} columns />
        <ChoiceGroup name="timing" legend="When would you like the work done?" options={opts.timing} value={v.timing} error={errors.timing} onChange={(val) => set('timing', val)} columns />
        <Field id="budget" label="Budget range (optional)" hint="Helps us suggest sensible options. Labour and equipment together.">
          <select id="field-budget" name="budget" className="input sm:max-w-sm" value={v.budget} aria-describedby="budget-hint" onChange={(e) => set('budget', e.target.value)}>
            {opts.budget.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </Field>
      </fieldset>

      {/* STEP 3 */}
      <fieldset hidden={!showStep(2)} className="space-y-7">
        <legend className="contents">
          <StepTitle refEl={step === 2 ? stepHeading : undefined} n={3} title="How can we reach you?" />
        </legend>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="name" label="Your name" error={errors.name}>
            <input id="field-name" name="name" className="input" autoComplete="name" required maxLength={100} value={v.name}
              aria-invalid={!!errors.name || undefined} aria-describedby={errors.name ? 'name-error' : undefined} onChange={(e) => set('name', e.target.value)} />
          </Field>
          <Field id="email" label="Email" error={errors.email}>
            <input id="field-email" name="email" type="email" className="input" autoComplete="email" required maxLength={254} value={v.email}
              aria-invalid={!!errors.email || undefined} aria-describedby={errors.email ? 'email-error' : undefined} onChange={(e) => set('email', e.target.value)} />
          </Field>
          <Field id="phone" label={v.preferredContact === 'phone' || v.preferredContact === 'text' ? 'Phone' : 'Phone (optional)'} error={errors.phone}>
            <input id="field-phone" name="phone" type="tel" className="input" autoComplete="tel" maxLength={30} value={v.phone}
              aria-invalid={!!errors.phone || undefined} aria-describedby={errors.phone ? 'phone-error' : undefined} onChange={(e) => set('phone', e.target.value)} />
          </Field>
        </div>
        <ChoiceGroup name="preferredContact" legend="Preferred contact method" options={opts.preferredContact} value={v.preferredContact} error={errors.preferredContact} onChange={(val) => set('preferredContact', val)} columns />
        <Field id="details" label="Anything else we should know? (optional)" hint="Brands or models you own, what you want to see or protect, access notes. Please don’t include alarm codes or passwords.">
          <textarea id="field-details" name="details" className="input" maxLength={2000} value={v.details} aria-describedby="details-hint" onChange={(e) => set('details', e.target.value)} />
        </Field>
        {opts.marketing && (
          <label className="choice">
            <input type="checkbox" name="marketingOptIn" value="yes" checked={v.marketingOptIn} onChange={(e) => set('marketingOptIn', e.target.checked)} />
            <span>Optional: send me occasional emails with tips and offers. You can unsubscribe at any time. This is not required for an estimate.</span>
          </label>
        )}
      </fieldset>

      {/* STEP 4 (review) — only meaningful with JavaScript */}
      {enhanced && step === 3 && (
        <section aria-labelledby="kt-review">
          <h2 id="kt-review" ref={stepHeading} tabIndex={-1} className="text-[1.9rem] outline-none">
            Review and send
          </h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {[
              ['Services', v.services.map((s) => label(opts.services, s)).join(', '), 0],
              ['Cameras / sensors', `${label(opts.cameraCount, v.cameraCount)} cameras · ${label(opts.sensorCount, v.sensorCount)} sensors`, 0],
              ['Own equipment', label(opts.ownsEquipment, v.ownsEquipment), 0],
              ['Location', `${label(opts.areas, v.area)}${v.postalCode ? ` · ${v.postalCode.toUpperCase()}` : ''}`, 1],
              ['Property', `${label(opts.propertyType, v.propertyType)}, ${label(opts.storeys, v.storeys)}`, 1],
              ['Timing', label(opts.timing, v.timing), 1],
              ['Contact', `${v.name} · ${v.email}${v.phone ? ` · ${v.phone}` : ''} (prefers ${label(opts.preferredContact, v.preferredContact).toLowerCase()})`, 2],
            ].map(([k, val, s]) => (
              <div key={k as string} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr_auto] sm:gap-4">
                <dt className="font-bold">{k}</dt>
                <dd className="break-words">{val}</dd>
                <dd>
                  <button type="button" className="link text-[0.95rem]" onClick={() => setStep(s as number)}>
                    Edit<span className="sr-only"> {k as string}</span>
                  </button>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div id="kt-form-note" className="mt-10 border-l-2 border-brass bg-paper p-5 text-[0.95rem] text-muted">
        <p>
          <strong className="text-ink">Why we ask:</strong> these answers let us prepare a realistic quote and contact you the way you prefer. We use them only to respond to your request — see our{' '}
          <Link href="/legal/privacy-policy" className="link">privacy policy</Link>. We will never ask for alarm codes or passwords. {hoursNote}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {enhanced && step > 0 && (
          <button key="back" type="button" className="btn btn-secondary" onClick={() => { setErrors({}); setStep((s) => s - 1); }}>
            Back
          </button>
        )}
        {enhanced && step < STEPS.length - 1 ? (
          <button key="continue" type="button" className="btn btn-primary" onClick={next}>
            Continue <Arrow />
          </button>
        ) : (
          <button key="submit" type="submit" className="btn btn-primary" disabled={status.kind === 'sending'} aria-disabled={status.kind === 'sending'}>
            {status.kind === 'sending' ? 'Sending…' : 'Send estimate request'} <Arrow />
          </button>
        )}
      </div>
    </form>
  );
}

function StepTitle({ n, title, refEl }: { n: number; title: string; refEl?: React.RefObject<HTMLHeadingElement | null> }) {
  return (
    <h2 ref={refEl} tabIndex={-1} className="mb-2 text-[1.9rem] outline-none">
      <span className="sr-only">Step {n}: </span>
      {title}
    </h2>
  );
}

function Field({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`field-${id}`} className="field-label">
        {label}
      </label>
      {hint && (
        <span id={`${id}-hint`} className="field-hint">
          {hint}
        </span>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

function ChoiceGroup({
  name,
  legend,
  hint,
  options,
  value,
  error,
  onChange,
  type = 'radio',
  columns = false,
}: {
  name: string;
  legend: string;
  hint?: string;
  options: Opt[];
  value: string | string[];
  error?: string;
  onChange: (val: string, checked: boolean) => void;
  type?: 'radio' | 'checkbox';
  columns?: boolean;
}) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <fieldset id={`field-${name}`} tabIndex={-1} aria-describedby={describedBy} aria-invalid={!!error || undefined} className="outline-none">
      <legend className="field-label">{legend}</legend>
      {hint && (
        <span id={`${name}-hint`} className="field-hint">
          {hint}
        </span>
      )}
      <div className={`mt-2 grid gap-2.5 ${columns ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
        {options.map((o) => {
          const checked = Array.isArray(value) ? value.includes(o.value) : value === o.value;
          return (
            <label key={o.value} className="choice">
              <input type={type} name={name} value={o.value} checked={checked} onChange={(e) => onChange(o.value, e.target.checked)} />
              <span>{o.label}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
