import { describe, expect, it } from 'vitest';
import { activeLocations, locations, nearbyLocations, getLocation } from '@/config/locations';
import { indexablePaths } from '@/lib/routes';
import { rateLimit, _resetRateLimits } from '@/lib/rateLimit';
import { business } from '@/config/business';
import { optionalServices } from '@/config/services';

describe('locations', () => {
  it('has unique slugs', () => expect(new Set(locations.map((l) => l.slug)).size).toBe(locations.length));
  it('covers every required municipality', () => {
    const required = ['toronto', 'mississauga', 'brampton', 'caledon', 'vaughan', 'markham', 'richmond-hill', 'aurora', 'newmarket', 'king', 'whitchurch-stouffville', 'east-gwillimbury', 'georgina', 'pickering', 'ajax', 'whitby', 'oshawa', 'clarington', 'scugog', 'uxbridge', 'brock', 'oakville', 'burlington', 'milton', 'halton-hills', 'barrie', 'innisfil', 'bradford-west-gwillimbury', 'new-tecumseth', 'essa', 'springwater', 'oro-medonte', 'orillia', 'hamilton'];
    for (const r of required) expect(getLocation(r), r).toBeDefined();
  });
  it('never labels Barrie, Innisfil, Orillia or Hamilton as GTA', () => {
    for (const s of ['barrie', 'innisfil', 'orillia', 'hamilton']) {
      const l = getLocation(s)!;
      expect(l.group).toBe('nearby');
      expect(l.governance.toLowerCase()).toContain('not part of the gta');
    }
  });
  it('uses plausible southern-Ontario coordinates', () => {
    for (const l of locations) {
      expect(l.lat).toBeGreaterThan(43.1);
      expect(l.lat).toBeLessThan(44.8);
      expect(l.lng).toBeGreaterThan(-80.2);
      expect(l.lng).toBeLessThan(-78.4);
    }
  });
  it('has unique intros (no city-name swapping)', () => {
    const intros = locations.map((l) => l.intro.replaceAll(l.name, '{CITY}'));
    expect(new Set(intros).size).toBe(intros.length);
  });
  it('finds nearby areas by distance', () => {
    const near = nearbyLocations(getLocation('barrie')!, 3).map((l) => l.slug);
    expect(near).toContain('innisfil');
    expect(near).not.toContain('hamilton');
  });
});

describe('sitemap rules', () => {
  const paths = indexablePaths().map((p) => p.path);
  it('excludes draft locations', () => {
    for (const l of activeLocations().filter((x) => x.status === 'draft')) expect(paths).not.toContain(`/service-areas/${l.slug}`);
  });
  it('includes published locations', () => expect(paths).toContain('/service-areas/toronto'));
  it('excludes unreviewed legal pages', () => {
    if (!business.legalPagesReviewed) expect(paths.some((p) => p.startsWith('/legal/'))).toBe(false);
  });
  it('excludes utility pages', () => {
    expect(paths).not.toContain('/request-an-estimate/received');
    expect(paths).not.toContain('/request-an-estimate/not-sent');
  });
});

describe('launch-safety defaults', () => {
  it('does not publish unconfirmed details', () => {
    expect(business.phone).toBeNull();
    expect(business.threeHourResponseGuarantee).toBe(false);
    expect(business.insurance).toBeNull();
  });
  it('keeps specialist services and uploads off', () => {
    expect(optionalServices.wiredCameras.enabled).toBe(false);
    expect(optionalServices.professionalMonitoring.enabled).toBe(false);
    expect(optionalServices.electricalWork.enabled).toBe(false);
    expect(optionalServices.photoUploads.enabled).toBe(false);
  });
});

describe('rateLimit', () => {
  it('blocks after the limit within the window and recovers after it', () => {
    _resetRateLimits();
    const t = 1_000_000;
    for (let i = 0; i < 3; i++) expect(rateLimit('k', 3, 1000, t + i).ok).toBe(true);
    expect(rateLimit('k', 3, 1000, t + 10).ok).toBe(false);
    expect(rateLimit('k', 3, 1000, t + 2000).ok).toBe(true);
  });
});
