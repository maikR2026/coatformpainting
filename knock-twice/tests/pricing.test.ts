import { describe, expect, it } from 'vitest';
import { calculateLabour, calculateTroubleshooting, pricing } from '@/config/pricing';

describe('pricing configuration', () => {
  it('matches the provisional labour prices', () => {
    expect(pricing.cameras).toEqual({ first: 149, additional: 79 });
    expect(pricing.doorbell).toEqual({ standalone: 149, addOn: 79 });
    expect(pricing.alarm.starter).toBe(249);
    expect(pricing.alarm.extraContactSensor).toBe(20);
    expect(pricing.alarm.extraMotionSensor).toBe(30);
    expect(pricing.alarm.extraKeypad).toBe(49);
    expect(pricing.troubleshooting).toEqual({ firstHour: 149, additionalHourly: 85 });
    expect(pricing.alarm.starterIncludes).toEqual({ panels: 1, keypads: 1, contactSensors: 4, motionSensors: 1 });
  });
  it('is unpublished by default', () => {
    expect(pricing.published).toBe(false);
  });
});

describe('calculateLabour', () => {
  it('prices one camera', () => expect(calculateLabour({ cameras: 1 }).total).toBe(149));
  it('prices additional cameras on the same visit', () => expect(calculateLabour({ cameras: 4 }).total).toBe(149 + 3 * 79));
  it('prices a standalone doorbell', () => expect(calculateLabour({ doorbell: true }).total).toBe(149));
  it('discounts a doorbell added to a camera install', () => expect(calculateLabour({ cameras: 2, doorbell: true }).total).toBe(149 + 79 + 79));
  it('discounts a doorbell added to an alarm install', () => expect(calculateLabour({ alarmStarter: true, doorbell: true }).total).toBe(249 + 79));
  it('prices alarm extras', () =>
    expect(calculateLabour({ alarmStarter: true, extraContactSensors: 2, extraMotionSensors: 1, extraKeypads: 1 }).total).toBe(249 + 40 + 30 + 49));
  it('ignores alarm extras without a starter installation', () => expect(calculateLabour({ extraContactSensors: 3 }).total).toBe(0));
  it('ignores negative and fractional quantities safely', () => {
    expect(calculateLabour({ cameras: -2 }).total).toBe(0);
    expect(calculateLabour({ cameras: 2.7 }).total).toBe(149 + 79);
    expect(calculateLabour({ cameras: Number.NaN }).total).toBe(0);
  });
  it('itemises line totals that sum to the total', () => {
    const r = calculateLabour({ cameras: 3, alarmStarter: true, extraContactSensors: 1, doorbell: true });
    expect(r.items.reduce((s, i) => s + i.total, 0)).toBe(r.total);
    expect(r.total).toBe(149 + 2 * 79 + 249 + 20 + 79);
  });
});

describe('calculateTroubleshooting', () => {
  it('includes the first hour', () => expect(calculateTroubleshooting(1)).toBe(149));
  it('never charges less than the first hour', () => expect(calculateTroubleshooting(0)).toBe(149));
  it('adds approved hours', () => expect(calculateTroubleshooting(3)).toBe(149 + 2 * 85));
});
