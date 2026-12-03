import { coreServices, optionalServices } from '@/config/services';
import { activeLocations } from '@/config/locations';

/** Option lists shared by the form (labels) and the server (validation). */
export const options = {
  preferredContact: [
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Phone call' },
    { value: 'text', label: 'Text message' },
  ],
  services: [
    ...coreServices.filter((s) => s.enabled).map((s) => ({ value: s.formValue, label: s.name })),
    ...(optionalServices.wiredCameras.enabled ? [{ value: 'wired-cameras', label: optionalServices.wiredCameras.label }] : []),
    { value: 'not-sure', label: 'Not sure — please recommend' },
  ],
  cameraCount: [
    { value: 'none', label: 'None' },
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3-4', label: '3–4' },
    { value: '5+', label: '5 or more' },
    { value: 'not-sure', label: 'Not sure — please recommend' },
  ],
  sensorCount: [
    { value: 'none', label: 'None' },
    { value: '1-4', label: '1–4' },
    { value: '5-8', label: '5–8' },
    { value: '9+', label: '9 or more' },
    { value: 'not-sure', label: 'Not sure — please recommend' },
  ],
  ownsEquipment: [
    { value: 'yes', label: 'Yes, I have the equipment' },
    { value: 'some', label: 'Some of it' },
    { value: 'no', label: 'No, not yet' },
    { value: 'not-sure', label: 'Not sure what I need' },
  ],
  propertyType: [
    { value: 'detached', label: 'Detached house' },
    { value: 'semi', label: 'Semi-detached' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'condo', label: 'Condo or apartment' },
    { value: 'other', label: 'Other' },
  ],
  storeys: [
    { value: '1', label: '1 storey / bungalow' },
    { value: '2', label: '2 storeys' },
    { value: '3+', label: '3 or more' },
    { value: 'not-sure', label: 'Not sure' },
  ],
  timing: [
    { value: 'soon', label: 'As soon as possible' },
    { value: '2-4-weeks', label: 'In the next 2–4 weeks' },
    { value: '1-3-months', label: 'In 1–3 months' },
    { value: 'flexible', label: 'Flexible / just researching' },
  ],
  budget: [
    { value: '', label: 'Prefer not to say' },
    { value: 'under-500', label: 'Under $500' },
    { value: '500-1000', label: '$500 – $1,000' },
    { value: '1000-2000', label: '$1,000 – $2,000' },
    { value: '2000+', label: 'Over $2,000' },
    { value: 'not-sure', label: 'Not sure' },
  ],
  monitoring: [
    { value: 'yes', label: 'Yes, I’m interested' },
    { value: 'no', label: 'No' },
    { value: 'not-sure', label: 'Not sure — tell me more' },
  ],
} as const;

export const OTHER_AREA = 'other';
export const areaOptions = () => [
  ...activeLocations()
    .map((l) => ({ value: l.slug, label: l.name }))
    .sort((a, b) => a.label.localeCompare(b.label)),
  { value: OTHER_AREA, label: 'Other / not listed' },
];


export type EstimateSummaryInput = {
  name: string; email: string; phone?: string; area: string; postalCode?: string; preferredContact: string;
  services: string[]; cameraCount: string; sensorCount: string; ownsEquipment: string; monitoring?: string;
  propertyType: string; storeys: string; timing: string; budget?: string; details?: string; marketingOptIn?: boolean;
};

export const labelFor = (list: readonly { value: string; label: string }[], v: string | undefined) =>
  list.find((o) => o.value === v)?.label ?? (v || '—');

/** Plain-text summary used in the notification email (and for the visitor to copy if delivery fails). */
export function summarize(d: EstimateSummaryInput): string {
  const area = labelFor(areaOptions(), d.area);
  const lines = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || '—'}`,
    `Preferred contact: ${labelFor(options.preferredContact, d.preferredContact)}`,
    `Municipality: ${area}`,
    `Postal code: ${d.postalCode ? d.postalCode.toUpperCase() : '—'}`,
    '',
    `Services: ${d.services.map((s) => labelFor(options.services, s)).join(', ')}`,
    `Approx. cameras: ${labelFor(options.cameraCount, d.cameraCount)}`,
    `Approx. door/window sensors: ${labelFor(options.sensorCount, d.sensorCount)}`,
    `Owns equipment: ${labelFor(options.ownsEquipment, d.ownsEquipment)}`,
    ...(d.monitoring ? [`Monitoring interest: ${labelFor(options.monitoring, d.monitoring)}`] : []),
    `Property: ${labelFor(options.propertyType, d.propertyType)}, ${labelFor(options.storeys, d.storeys)}`,
    `Timing: ${labelFor(options.timing, d.timing)}`,
    `Budget: ${d.budget ? labelFor(options.budget, d.budget) : 'Not given'}`,
    ...(d.marketingOptIn !== undefined ? [`Marketing emails opt-in: ${d.marketingOptIn ? 'Yes' : 'No'}`] : []),
    '',
    'Details:',
    d.details || '—',
  ];
  return lines.join('\n');
}
