import { business } from '@/config/business';
import { privacySettings as ps } from '@/config/privacy';
import { optionalServices } from '@/config/services';
import { integrations } from '@/config/integrations';

export type LegalSection = { heading: string; paragraphs?: string[]; list?: string[] };
export type LegalPage = { slug: string; title: string; description: string; intro: string; sections: LegalSection[] };

const entity = business.legalEntityName ?? business.name;
const contact = `${ps.privacyContactName}, ${business.email}${business.mailingAddress ? `, ${business.mailingAddress}` : ''}`;

export const legalPages: LegalPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'How Knock Twice Security Systems collects, uses, stores and protects personal information.',
    intro: `${entity} (“Knock Twice”, “we”, “us”) respects your privacy. This policy explains what personal information we collect through this website and in providing our services, why we collect it, and the choices you have. We aim to follow Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).`,
    sections: [
      {
        heading: 'Information we collect',
        paragraphs: ['When you request an estimate or contact us, we collect the information you choose to give us:'],
        list: [
          'Your name, email address and phone number',
          'Your municipality or postal code, and your preferred contact method',
          'Details about the work you want: services, approximate device counts, property type, timing, optional budget and any notes you add',
          ...(optionalServices.photoUploads.enabled ? ['Photos you choose to upload'] : []),
        ],
      },
      {
        heading: 'Information we never ask for',
        paragraphs: [
          'We will never ask you — on this website, by email or by phone — for your alarm codes, account passwords, Wi-Fi passwords or other security credentials. During an installation you enter these yourself. Please do not include them in any message to us.',
        ],
      },
      {
        heading: 'How we use your information',
        list: [
          'To respond to your request, prepare a quote and arrange an appointment',
          'To provide, support and invoice the services you agree to',
          'To keep records required for accounting, tax and legal purposes',
          'To protect this website from spam and abuse',
        ],
        paragraphs: [
          optionalServices.marketingEmails.enabled
            ? 'We send marketing emails only if you separately opt in. You can unsubscribe at any time.'
            : 'We do not send marketing emails. We contact you only about your request or your job.',
          'We do not sell or rent personal information.',
        ],
      },
      {
        heading: 'Consent',
        paragraphs: [
          'By submitting a request, you consent to us using your information to respond to it. You can withdraw consent at any time by contacting us, subject to legal or contractual restrictions; we may then be unable to provide a quote or service.',
        ],
      },
      {
        heading: 'How the website handles your request',
        paragraphs: [
          ps.websiteStoresInquiries
            ? 'Estimate requests are stored in a secured database with restricted access.'
            : 'The website does not keep a database of estimate requests. When you submit the form, your request is validated and sent by email to our business inbox. It is not published or shared publicly.',
          'To protect the form from abuse, our server briefly processes your IP address for rate limiting. It is not stored with your request.',
        ],
      },
      {
        heading: 'Service providers and storage outside Canada',
        paragraphs: [
          'We use a small number of service providers to operate the website and our business. They may process personal information on our behalf, and some are located outside Canada, which means your information may be subject to the laws of those countries.',
        ],
        list: ps.processors.map((p) => `${p.name} — ${p.purpose}. Location: ${p.location}.`),
      },
      {
        heading: 'Cookies, analytics and maps',
        paragraphs: [
          integrations.analytics.provider
            ? 'We use privacy-focused analytics that do not use advertising cookies. We never send form contents to analytics.'
            : 'This website does not use analytics, advertising or tracking cookies.',
          `Service-area pages offer an interactive map. The map loads only if you choose to show it; at that point your browser requests map images directly from ${integrations.map.providerName}, which receives your IP address as part of that request.`,
        ],
      },
      {
        heading: 'How long we keep information',
        list: [
          `Estimate requests that do not lead to a job: deleted within ${ps.inquiryRetentionMonths} months of our last contact`,
          `Customer records such as quotes and invoices: ${ps.customerRecordRetention}`,
        ],
      },
      {
        heading: 'How we protect information',
        paragraphs: [
          'We use reasonable safeguards appropriate to the sensitivity of the information, including encrypted connections (HTTPS), restricted access to our inbox, and secret credentials kept on the server rather than in the website’s code. No method of transmission or storage is completely secure.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You may ask to access or correct the personal information we hold about you, or ask questions about how we handle it. We will respond within the time required by law. If you are not satisfied, you may contact the Office of the Privacy Commissioner of Canada.',
        ],
      },
      { heading: 'Contact', paragraphs: [`Privacy questions and requests: ${contact}.`] },
      { heading: 'Changes', paragraphs: [`We may update this policy. The date below shows when it last changed. Last updated: ${ps.lastUpdated}.`] },
    ],
  },
  {
    slug: 'terms-of-use',
    title: 'Website Terms of Use',
    description: 'Terms that apply to using the Knock Twice Security Systems website.',
    intro: `These terms apply to your use of ${business.domain} (the “website”), operated by ${entity}. By using the website, you agree to them.`,
    sections: [
      {
        heading: 'Information on this website',
        paragraphs: [
          'Articles, guides and service descriptions are general information to help you understand your options. They are not professional, legal or safety advice for your particular situation. Security equipment varies by manufacturer and model — always follow the manufacturer’s instructions and specifications.',
          'We try to keep information accurate and current, but we do not guarantee it is complete or error-free.',
        ],
      },
      {
        heading: 'Prices and quotes',
        paragraphs: [
          'Any prices shown on the website are provisional labour prices that exclude equipment and tax. They are not an offer. The price for your job is set out in a written quote, which may require photos or a site visit.',
        ],
      },
      {
        heading: 'Estimate requests',
        paragraphs: [
          'Submitting an estimate request does not create a contract or reserve an appointment. Please provide accurate information and do not submit alarm codes, passwords or other security credentials.',
        ],
      },
      {
        heading: 'Acceptable use',
        list: [
          'Do not misuse the website, including by submitting spam, automated requests or harmful content',
          'Do not attempt to gain unauthorised access to the website or its systems',
          'Do not copy the website’s content for commercial use without permission',
        ],
      },
      {
        heading: 'Third-party services and links',
        paragraphs: [
          'The website may link to other websites and offers an optional map from a third-party provider. We are not responsible for third-party content or services. Product and brand names belong to their owners; mentioning them does not imply any affiliation or endorsement.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: ['The Knock Twice name, logo, text and design of this website belong to us unless stated otherwise.'],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [
          'To the extent permitted by law, we are not liable for losses arising from use of, or inability to use, the website or reliance on its general information. Nothing in these terms limits rights you have under applicable consumer protection law.',
        ],
      },
      { heading: 'Governing law', paragraphs: ['These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there.'] },
      { heading: 'Contact', paragraphs: [`Questions about these terms: ${business.email}.`] },
    ],
  },
  {
    slug: 'service-terms',
    title: 'Installation & Service Terms',
    description: 'General terms for quotes, appointments, installations, troubleshooting and warranties at Knock Twice Security Systems.',
    intro: 'These general terms explain how our quotes, appointments and installations work. Your written quote may include additional or more specific terms; if there is a conflict, the written quote applies.',
    sections: [
      {
        heading: 'Quotes',
        list: [
          'Quotes are written and itemised, with labour listed separately from any equipment.',
          'Quotes state the assumptions they rely on (mounting surfaces, access, Wi-Fi, compatibility) and any travel charge.',
          'The validity period of a quote is stated on the quote.',
          'If we discover on site that conditions differ materially from those assumed, we will explain the change and agree any revised price with you before continuing.',
        ],
      },
      {
        heading: 'Scope of our work',
        paragraphs: [
          `We install and configure battery and wireless security cameras, wireless alarm equipment and battery video doorbells, install compatible customer-owned equipment, and provide troubleshooting and training. ${optionalServices.electricalWork.enabled ? '' : 'We do not perform electrical work. '}${optionalServices.professionalMonitoring.enabled ? '' : 'We do not provide professional alarm monitoring or emergency response. '}${optionalServices.wiredCameras.enabled ? '' : 'We do not currently install wired camera systems.'}`,
        ],
      },
      {
        heading: 'Your responsibilities',
        list: [
          'Provide safe access to the work areas and an adult present during the visit',
          'Have permission from your landlord, condominium corporation or property manager where required',
          'Create and keep control of your own app accounts, codes and passwords',
          'Maintain your internet service, Wi-Fi network and any subscriptions you choose',
        ],
      },
      {
        heading: 'Customer-supplied equipment',
        paragraphs: [
          'When you supply equipment, it remains covered only by its manufacturer’s warranty. We are not responsible for defects in equipment we did not supply, for incompatibility we identified and told you about, or for manufacturer app and service changes.',
        ],
      },
      {
        heading: 'Troubleshooting time',
        paragraphs: ['Troubleshooting visits include the first hour. Additional time is charged only after you approve it.'],
      },
      {
        heading: 'Payment, rescheduling and cancellation',
        paragraphs: [
          'Payment terms, accepted payment methods, any deposit and our rescheduling and cancellation terms are stated in your written quote before you accept it.',
        ],
      },
      {
        heading: 'Workmanship',
        paragraphs: [
          business.warrantyWording ??
            'Any workmanship warranty we offer, including its length and what it covers, is stated in writing on your quote. Manufacturer warranties on equipment are separate and provided by the manufacturer.',
        ],
      },
      {
        heading: 'What security equipment can and cannot do',
        paragraphs: [
          'Cameras, doorbells and alarms can deter, detect and record, but no system can guarantee that a break-in, theft or damage will not happen. Performance depends on equipment, settings, power, internet service and third-party apps outside our control.',
        ],
      },
      { heading: 'Contact', paragraphs: [`Questions about these terms: ${business.email}.`] },
    ],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility Statement',
    description: 'Our commitment to an accessible website and service for people with disabilities.',
    intro:
      'We want everyone — including people with disabilities and older visitors — to be able to use this website and our services comfortably.',
    sections: [
      {
        heading: 'Our website',
        paragraphs: ['This website is designed to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. Features include:'],
        list: [
          'Large, high-contrast text and generous spacing',
          'Full keyboard navigation with visible focus indicators',
          'Clearly labelled form fields with helpful error messages',
          'Reduced motion for visitors who prefer it',
          'Text alternatives for meaningful images; place names shown as text, not only on maps',
        ],
      },
      {
        heading: 'Our service',
        paragraphs: [
          'If you need accommodation — for example extra time during the walkthrough, written instructions, large-print notes, or communication by email instead of phone — tell us when you request an estimate and we will do our best to help.',
        ],
      },
      {
        heading: 'Feedback',
        paragraphs: [
          `If you have difficulty using any part of this website, or have suggestions, email ${business.email}. We will work with you to provide the information in another format.`,
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Notice',
    description: 'Which cookies and similar technologies the Knock Twice website uses.',
    intro: 'We keep this website as private as practical.',
    sections: [
      {
        heading: 'Cookies we use',
        paragraphs: [
          'This website does not set advertising, analytics or tracking cookies. Your browser may store small amounts of data needed for the site to work (for example, cached files).',
        ],
      },
      {
        heading: 'Third-party maps',
        paragraphs: [
          `Interactive maps are off until you choose to load them. When you do, your browser contacts ${integrations.map.providerName} to download map images. Their privacy terms apply to that request.`,
        ],
      },
      { heading: 'Changes', paragraphs: ['If we ever add analytics or other cookies, we will update this notice and our privacy policy first.'] },
    ],
  },
];

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug);
