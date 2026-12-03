/**
 * PRIVACY & DATA HANDLING SETTINGS
 * These values are printed in the privacy policy. Change them here so the
 * policy always matches how the business actually works.
 */
export const privacySettings = {
  /** The website does not keep a database of inquiries. Requests are emailed to the business inbox. */
  websiteStoresInquiries: false,
  /** How long estimate requests that don't become jobs are kept in the inbox before deletion. */
  inquiryRetentionMonths: 12,
  /** Customer job records (quotes, invoices). Canadian tax rules generally require six years. */
  customerRecordRetention: 'as long as required for tax, accounting and legal purposes — generally six years after the end of the tax year they relate to',
  /** Service providers that may process personal information. Keep accurate. */
  processors: [
    { name: 'Website hosting provider', purpose: 'Serving the website and processing form submissions', location: 'To be confirmed at deployment (for example, Vercel or Netlify, which may process data in the United States)' },
    { name: 'Resend (email delivery)', purpose: 'Delivering estimate requests to our inbox', location: 'United States' },
    { name: 'Business email provider', purpose: 'Receiving and storing correspondence', location: 'To be confirmed' },
    { name: 'OpenStreetMap tile servers', purpose: 'Showing an interactive map — only if you choose to load it', location: 'Operated by the OpenStreetMap Foundation; servers may be outside Canada' },
  ],
  /** Privacy officer contact (defaults to the business email). */
  privacyContactName: 'Privacy Officer, Knock Twice Security Systems',
  lastUpdated: '2026-12-03',
};
