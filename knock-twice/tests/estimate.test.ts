import { describe, expect, it } from 'vitest';
import { estimateSchema, formDataToInput, summarize } from '@/lib/estimate';

const valid = {
  name: 'Sam Example',
  email: 'sam@example.com',
  phone: '',
  area: 'barrie',
  postalCode: '',
  preferredContact: 'email',
  services: ['cameras', 'doorbell'],
  cameraCount: '2',
  sensorCount: 'none',
  ownsEquipment: 'yes',
  propertyType: 'detached',
  storeys: '2',
  timing: 'flexible',
  budget: '',
  details: 'Front door and driveway.',
};

describe('estimateSchema', () => {
  it('accepts a complete request', () => expect(estimateSchema.safeParse(valid).success).toBe(true));
  it('accepts "not sure" answers', () =>
    expect(estimateSchema.safeParse({ ...valid, services: ['not-sure'], cameraCount: 'not-sure', sensorCount: 'not-sure', ownsEquipment: 'not-sure' }).success).toBe(true));
  it('requires a phone when phone contact is preferred', () => {
    const r = estimateSchema.safeParse({ ...valid, preferredContact: 'phone' });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0].path).toEqual(['phone']);
  });
  it('requires a postal code for unlisted areas', () => {
    expect(estimateSchema.safeParse({ ...valid, area: 'other' }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...valid, area: 'other', postalCode: 'L4M 1A1' }).success).toBe(true);
  });
  it('rejects invalid postal codes and emails', () => {
    expect(estimateSchema.safeParse({ ...valid, postalCode: '12345' }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false);
  });
  it('rejects unknown option values and areas', () => {
    expect(estimateSchema.safeParse({ ...valid, services: ['monitoring'] }).success).toBe(false);
    expect(estimateSchema.safeParse({ ...valid, area: 'atlantis' }).success).toBe(false);
  });
  it('rejects oversized text', () => expect(estimateSchema.safeParse({ ...valid, details: 'x'.repeat(2001) }).success).toBe(false));
  it('does not accept a monitoring answer while monitoring is disabled', () =>
    expect(estimateSchema.safeParse({ ...valid, monitoring: 'yes' }).success).toBe(false));
  it('strips control characters', () => {
    const r = estimateSchema.parse({ ...valid, name: 'Sam\u0000 Example' });
    expect(r.name).toBe('Sam Example');
  });
  it('round-trips a urlencoded form submission', () => {
    const fd = new FormData();
    for (const [k, v] of Object.entries(valid)) {
      if (Array.isArray(v)) v.forEach((x) => fd.append(k, x));
      else fd.append(k, v);
    }
    expect(estimateSchema.safeParse(formDataToInput(fd)).success).toBe(true);
  });
  it('summarises with readable labels', () => {
    const text = summarize(estimateSchema.parse(valid));
    expect(text).toContain('Municipality: Barrie');
    expect(text).toContain('Security camera installation, Video doorbell installation');
  });
});
