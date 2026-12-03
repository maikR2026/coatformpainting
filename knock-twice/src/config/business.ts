/**
 * BUSINESS CONFIGURATION — the single source of truth for who we are.
 *
 * Every page, the footer, structured data and the estimate form read from here.
 * Rule of thumb: if something is not confirmed, leave it `null` / empty and the
 * site simply won't mention it. Never put a placeholder value in a field.
 * Run `npm run launch-check` to see what is still missing.
 */

export type DayHours = { days: string; opens: string | null; closes: string | null; note?: string };

export const business = {
  name: 'Knock Twice Security Systems',
  shortName: 'Knock Twice',
  /** Canonical origin. Used for canonical URLs, sitemap and structured data. */
  domain: 'knocktwice.ca',
  url: 'https://knocktwice.ca',

  /** Public contact email (supplied by the owner). Confirm the mailbox receives mail before launch. */
  email: 'info@knocktwice.ca',

  /**
   * Public phone number. Leave null until a real, answered line exists.
   * Example once confirmed: { display: '416-555-0000', e164: '+14165550000' }
   */
  phone: null as null | { display: string; e164: string },

  /**
   * Business hours. null = not yet confirmed; the site then says "business hours"
   * without listing times. Example:
   * [{ days: 'Monday – Friday', opens: '08:00', closes: '18:00' }, { days: 'Saturday', opens: '09:00', closes: '15:00' }]
   */
  hours: null as null | DayHours[],

  /**
   * Optional response-time statement shown after an estimate request, e.g.
   * "We usually reply within one business day." Keep null unless you can keep the promise.
   */
  responseStatement: null as null | string,
  /** A same-day / three-hour response promise. Do not enable unless you can honour it every time. */
  threeHourResponseGuarantee: false,

  /** Short region description used in copy. */
  regionSummary: 'Toronto, the GTA and nearby Simcoe County and Hamilton communities',

  /** Social profiles. Add only profiles that exist: { name: 'Instagram', url: 'https://…' } */
  social: [] as { name: string; url: string }[],

  /**
   * Insurance / credentials. Leave null / empty until you hold the documents.
   * e.g. insurance: 'Commercial general liability insurance — certificate available on request.'
   */
  insurance: null as null | string,
  credentials: [] as string[],

  /** Workmanship warranty wording. null = the site says warranty terms are stated in the written quote. */
  warrantyWording: null as null | string,

  /** Founder / owner details for the About page. Keep null until the owner approves a bio. */
  founder: null as null | { name: string; role: string; bio: string },

  /** Legal entity name for the policies, if different from the trading name (e.g. a numbered company). */
  legalEntityName: null as null | string,

  /** Mailing address for privacy requests. Never invent one; leave null until you have it. */
  mailingAddress: null as null | string,

  /** Owner has reviewed the privacy policy and terms with a qualified advisor. */
  legalPagesReviewed: false,
} as const;

export const contactLine = () =>
  business.phone ? `${business.phone.display} · ${business.email}` : business.email;
