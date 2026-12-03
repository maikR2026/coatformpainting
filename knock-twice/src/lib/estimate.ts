import { z } from 'zod';
import { optionalServices } from '@/config/services';
import { OTHER_AREA, areaOptions, options } from './estimateOptions';

export { OTHER_AREA, areaOptions, options, labelFor, summarize } from './estimateOptions';

const vals = <T extends readonly { value: string }[]>(o: T) => o.map((x) => x.value) as [string, ...string[]];
const clean = (max: number) =>
  z
    .string()
    .transform((s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim())
    .pipe(z.string().max(max));

const postal = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ -]?\d[ABCEGHJ-NPRSTV-Z]\d$/i;

export const estimateSchema = z
  .object({
    name: clean(100).pipe(z.string().min(2, 'Please enter your name.')),
    email: clean(254).pipe(z.email('Please enter a valid email address.')),
    phone: clean(30)
      .optional()
      .default('')
      .refine((v) => v === '' || /^[+()\-.\s\d]{7,30}$/.test(v) && v.replace(/\D/g, '').length >= 10, 'Please enter a 10-digit phone number.'),
    area: z.enum(vals(areaOptions()), { message: 'Please choose your municipality.' }),
    postalCode: clean(10)
      .optional()
      .default('')
      .refine((v) => v === '' || postal.test(v), 'Please enter a valid Canadian postal code, e.g. M4C 1B5.'),
    preferredContact: z.enum(vals(options.preferredContact), { message: 'Please choose how we should contact you.' }),
    services: z.array(z.enum(vals(options.services))).min(1, 'Please choose at least one option.').max(10),
    cameraCount: z.enum(vals(options.cameraCount), { message: 'Please choose an option.' }),
    sensorCount: z.enum(vals(options.sensorCount), { message: 'Please choose an option.' }),
    ownsEquipment: z.enum(vals(options.ownsEquipment), { message: 'Please choose an option.' }),
    propertyType: z.enum(vals(options.propertyType), { message: 'Please choose your property type.' }),
    storeys: z.enum(vals(options.storeys), { message: 'Please choose an option.' }),
    timing: z.enum(vals(options.timing), { message: 'Please choose your timing.' }),
    budget: z.enum(vals(options.budget)).optional().default(''),
    monitoring: optionalServices.professionalMonitoring.enabled ? z.enum(vals(options.monitoring)).optional() : z.undefined().optional(),
    details: clean(2000).optional().default(''),
    marketingOptIn: optionalServices.marketingEmails.enabled ? z.boolean().optional().default(false) : z.undefined().optional(),
  })
  .superRefine((d, ctx) => {
    if ((d.preferredContact === 'phone' || d.preferredContact === 'text') && !d.phone) {
      ctx.addIssue({ code: 'custom', path: ['phone'], message: 'Please add a phone number so we can call or text you.' });
    }
    if (d.area === OTHER_AREA && !d.postalCode) {
      ctx.addIssue({ code: 'custom', path: ['postalCode'], message: 'Please add your postal code so we can check whether we serve your area.' });
    }
  });

export type EstimateInput = z.infer<typeof estimateSchema>;

/** Which step each field belongs to (for showing errors on the right step). */
export const fieldStep: Record<string, number> = {
  services: 0,
  cameraCount: 0,
  sensorCount: 0,
  ownsEquipment: 0,
  monitoring: 0,
  area: 1,
  postalCode: 1,
  propertyType: 1,
  storeys: 1,
  timing: 1,
  budget: 1,
  name: 2,
  email: 2,
  phone: 2,
  preferredContact: 2,
  details: 2,
  marketingOptIn: 2,
};

/** Converts a urlencoded / multipart form submission into the schema's shape. */
export function formDataToInput(fd: FormData): Record<string, unknown> {
  const get = (k: string) => {
    const v = fd.get(k);
    return typeof v === 'string' ? v : undefined;
  };
  return {
    name: get('name') ?? '',
    email: get('email') ?? '',
    phone: get('phone') ?? '',
    area: get('area') ?? '',
    postalCode: get('postalCode') ?? '',
    preferredContact: get('preferredContact') ?? '',
    services: fd.getAll('services').filter((v): v is string => typeof v === 'string'),
    cameraCount: get('cameraCount') ?? '',
    sensorCount: get('sensorCount') ?? '',
    ownsEquipment: get('ownsEquipment') ?? '',
    propertyType: get('propertyType') ?? '',
    storeys: get('storeys') ?? '',
    timing: get('timing') ?? '',
    budget: get('budget') ?? '',
    monitoring: optionalServices.professionalMonitoring.enabled ? get('monitoring') || undefined : undefined,
    details: get('details') ?? '',
    marketingOptIn: optionalServices.marketingEmails.enabled ? get('marketingOptIn') === 'yes' : undefined,
  };
}

