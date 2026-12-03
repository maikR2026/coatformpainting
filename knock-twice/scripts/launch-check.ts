/**
 * Pre-launch readiness report. Run: npm run launch-check
 * Reads the central configuration and environment and lists what is still
 * missing before the site should be switched to SITE_MODE=production.
 */
import { business } from '../src/config/business';
import { pricing } from '../src/config/pricing';
import { locations } from '../src/config/locations';
import { optionalServices } from '../src/config/services';

type Item = { level: 'BLOCKER' | 'REVIEW' | 'OK'; text: string };
const items: Item[] = [];
const add = (level: Item['level'], text: string) => items.push({ level, text });

add('REVIEW', `Confirm the domain ${business.domain} is registered to the business and DNS points at the host.`);
add('REVIEW', `Confirm the mailbox ${business.email} exists and receives mail (send a test).`);
if (!process.env.RESEND_API_KEY || !process.env.ESTIMATE_FROM_EMAIL) add('BLOCKER', 'Estimate email delivery is not configured (RESEND_API_KEY, ESTIMATE_FROM_EMAIL). The form will honestly say requests cannot be sent.');
else add('OK', 'Estimate email delivery variables are set (send a real test request after deploy).');
if (!business.phone) add('REVIEW', 'No public phone number. That is fine if email is the only channel; add one in src/config/business.ts once a real line exists.');
if (!business.hours) add('REVIEW', 'Business hours not set. The site says "during business hours" without listing times.');
if (!business.legalPagesReviewed) add('BLOCKER', 'Privacy policy and terms are drafts. Have them reviewed, then set legalPagesReviewed: true.');
if (!business.legalEntityName) add('REVIEW', 'Legal entity name not set (needed if the business is incorporated or registered under another name).');
if (!business.mailingAddress) add('REVIEW', 'No mailing address for privacy requests (optional under PIPEDA if email works, but recommended).');
if (!business.insurance) add('REVIEW', 'Insurance not stated. Add wording only once a certificate is in hand.');
if (!business.warrantyWording) add('REVIEW', 'Workmanship warranty wording not set; service terms say it is stated on each quote.');
if (!pricing.published) add('REVIEW', 'Public pricing is hidden. Confirm prices in src/config/pricing.ts and set published: true when ready.');
add('REVIEW', 'Decide how partial troubleshooting hours are billed and state it in quotes.');
const drafts = locations.filter((l) => l.enabled && l.status === 'draft');
if (drafts.length) add('REVIEW', `Draft (noindex) service-area pages to expand and review: ${drafts.map((l) => l.name).join(', ')}.`);
const unreviewed = locations.filter((l) => l.enabled && l.status === 'published' && !l.factsReviewed);
if (unreviewed.length) add('REVIEW', `${unreviewed.length} published area pages have local facts not yet checked against official municipal sources (set factsReviewed: true after checking).`);
if (optionalServices.photoUploads.enabled) add('BLOCKER', 'Photo uploads are enabled, but no secure storage is implemented. Turn this off.');
if (process.env.SITE_MODE !== 'production') add('REVIEW', 'SITE_MODE is not "production": the site is noindex and robots.txt blocks crawlers (correct for previews).');
if (!process.env.GOOGLE_SITE_VERIFICATION) add('REVIEW', 'Google Search Console verification token not set (GOOGLE_SITE_VERIFICATION), or verify via DNS instead.');

const order = { BLOCKER: 0, REVIEW: 1, OK: 2 };
for (const i of items.sort((a, b) => order[a.level] - order[b.level])) console.log(`[${i.level}] ${i.text}`);
const blockers = items.filter((i) => i.level === 'BLOCKER').length;
console.log(`\n${blockers} blocker(s). ${blockers ? 'Not ready for launch.' : 'No blockers — finish the review items, then launch.'}`);
process.exitCode = blockers ? 1 : 0;
