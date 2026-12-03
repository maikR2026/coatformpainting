// End-to-end verification against a running production server.
//   BASE=http://localhost:3000 MOCK=http://localhost:4010 node scripts/verify.mjs
// Requires Playwright with Chromium available.
import { createRequire } from 'node:module';
// CommonJS resolution so a globally installed Playwright (NODE_PATH) also works.
const { chromium } = createRequire(import.meta.url)('playwright');
import AxeBuilder from '@axe-core/playwright';

const BASE = process.env.BASE || 'http://localhost:3000';
const MOCK = process.env.MOCK || '';
const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`); };

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });

// ---------------------------------------------------------------- crawl
const sitemapXml = await (await fetch(`${BASE}/sitemap.xml`)).text();
const sitemapPaths = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const extra = ['/service-areas/essa', '/service-areas/brock', '/legal/privacy-policy', '/legal/terms-of-use', '/legal/service-terms', '/legal/accessibility', '/legal/cookies', '/request-an-estimate/received'];
const pages = [...new Set([...sitemapPaths, ...extra])];
ok('sitemap lists pages', sitemapPaths.length > 30, `${sitemapPaths.length} URLs`);

const titles = new Map(), descs = new Map();
const links = new Set();
let consoleErrors = 0, badStatus = 0, h1Problems = 0, canonicalProblems = 0, brokenImages = 0, axeViolations = 0;
const axeSummary = {};
for (const path of pages) {
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  page.on('pageerror', (e) => errs.push(e.message));
  const res = await page.goto(BASE + path, { waitUntil: 'networkidle' });
  if (res.status() !== 200) { badStatus++; console.log('  status', res.status(), path); }
  const info = await page.evaluate(() => ({
    title: document.title,
    desc: document.querySelector('meta[name="description"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    h1: document.querySelectorAll('h1').length,
    links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
    jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { JSON.parse(s.textContent); return true; } catch { return false; } }),
  }));
  if (errs.length) { consoleErrors += errs.length; console.log('  console', path, errs); }
  if (info.h1 !== 1) { h1Problems++; console.log('  h1 count', info.h1, path); }
  const expectedCanonical = new URL(path, 'https://knocktwice.ca').href.replace(/\/$/, '') || 'https://knocktwice.ca';
  if (!path.includes('received') && info.canonical?.replace(/\/$/, '') !== expectedCanonical.replace(/\/$/, '')) { canonicalProblems++; console.log('  canonical', path, info.canonical); }
  if (info.broken.length) { brokenImages += info.broken.length; console.log('  broken img', path, info.broken); }
  if (info.jsonld.includes(false)) console.log('  invalid JSON-LD', path);
  titles.set(info.title, [...(titles.get(info.title) || []), path]);
  descs.set(info.desc, [...(descs.get(info.desc) || []), path]);
  info.links.forEach((h) => h.startsWith('/') && links.add(h.split('#')[0]));
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  for (const v of axe.violations) { axeViolations += v.nodes.length; axeSummary[v.id] = (axeSummary[v.id] || 0) + v.nodes.length; }
  await page.close();
}
ok('all pages return 200', badStatus === 0, `${pages.length} pages`);
ok('no console errors', consoleErrors === 0, `${consoleErrors}`);
ok('exactly one h1 per page', h1Problems === 0);
ok('canonical URLs correct', canonicalProblems === 0);
ok('no broken images', brokenImages === 0);
const dupT = [...titles].filter(([, p]) => p.length > 1), dupD = [...descs].filter(([, p]) => p.length > 1);
ok('unique titles', dupT.length === 0, dupT.map(([t, p]) => `${t}: ${p}`).join('; '));
ok('unique meta descriptions', dupD.length === 0, dupD.map(([t, p]) => `${p}`).join('; '));
ok('axe WCAG 2.x A/AA: no violations', axeViolations === 0, JSON.stringify(axeSummary));

let brokenLinks = [];
for (const l of links) {
  const r = await fetch(BASE + l, { redirect: 'manual' });
  if (r.status >= 400) brokenLinks.push(`${l} (${r.status})`);
}
ok('no broken internal links', brokenLinks.length === 0, `${links.size} unique links checked ${brokenLinks.join(', ')}`);

// ---------------------------------------------------------------- SEO controls
const robots = await (await fetch(`${BASE}/robots.txt`)).text();
const home = await (await fetch(BASE + '/')).text();
const draft = await (await fetch(BASE + '/service-areas/essa')).text();
const published = await (await fetch(BASE + '/service-areas/toronto')).text();
const mode = robots.includes('Disallow: /\n') || robots.trim().endsWith('Disallow: /') ? 'preview' : 'production';
console.log(`  site mode detected: ${mode}`);
ok('draft location is noindex', /<meta name="robots" content="noindex/.test(draft));
ok('draft location absent from sitemap', !sitemapPaths.includes('/service-areas/essa'));
if (mode === 'preview') {
  ok('preview: robots.txt blocks all', /Disallow: \/\s*$/m.test(robots));
  ok('preview: pages are noindex', /<meta name="robots" content="noindex/.test(home) && /<meta name="robots" content="noindex/.test(published));
} else {
  ok('production: robots allows and links sitemap', robots.includes('Allow: /') && robots.includes('Sitemap: https://knocktwice.ca/sitemap.xml'));
  ok('production: published location indexable', /<meta name="robots" content="index, follow"/.test(published));
}
ok('Organization JSON-LD present without invented address', home.includes('"@type":"Organization"') && !home.includes('PostalAddress') && !home.includes('aggregateRating'));
ok('Article JSON-LD on articles', (await (await fetch(BASE + '/resources/preparing-for-installation')).text()).includes('"@type":"Article"'));
ok('BreadcrumbList on inner pages', published.includes('BreadcrumbList'));
ok('Open Graph image', home.includes('og:image') && (await fetch(BASE + '/og-image.png')).status === 200);
ok('no phone number published', !/tel:/.test(home));
ok('no fabricated claims', !/(\d+\+? years|testimonial|★|5-star|certified|licensed and insured|guarantee)/i.test(home.replace(/<script[\s\S]*?<\/script>/g, '')));
ok('pricing hidden by default', !/\$149|\$249/.test(await (await fetch(BASE + '/pricing')).text()));
const r404 = await fetch(BASE + '/no-such-page');
ok('404 page', r404.status === 404 && (await r404.text()).includes('Nobody’s home'));
const redir = await fetch(BASE + '/quote', { redirect: 'manual' });
ok('legacy redirects (308)', redir.status === 308 && redir.headers.get('location')?.endsWith('/request-an-estimate'));

// ---------------------------------------------------------------- security
const h = (await fetch(BASE + '/')).headers;
ok('security headers', ['content-security-policy', 'strict-transport-security', 'x-content-type-options', 'x-frame-options', 'referrer-policy', 'permissions-policy'].every((k) => h.get(k)), h.get('content-security-policy'));
ok('no x-powered-by', !h.get('x-powered-by'));
const api = (body, headers = {}) => fetch(`${BASE}/api/estimate`, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body });
ok('API rejects GET', (await fetch(`${BASE}/api/estimate`)).status === 405);
ok('API rejects cross-origin', (await api('{}', { origin: 'https://evil.example', 'x-real-ip': '10.0.0.1' })).status === 403);
ok('API rejects oversized body', (await api('x'.repeat(40000), { 'x-real-ip': '10.0.0.2' })).status === 413);
const invalid = await api(JSON.stringify({ name: '<script>' }), { 'x-real-ip': '10.0.0.3' });
const invalidBody = await invalid.json();
ok('API validates server-side with field errors', invalid.status === 400 && invalidBody.error === 'invalid' && !!invalidBody.fields.email, JSON.stringify(Object.keys(invalidBody.fields || {})));
const malformed = await api('{not json', { 'x-real-ip': '10.0.0.4' });
ok('API handles malformed JSON without leaking details', malformed.status === 400 && !(await malformed.text()).includes('SyntaxError'));
let last429 = 0;
for (let i = 0; i < 7; i++) last429 = (await api('{}', { 'x-real-ip': '10.0.0.9' })).status;
ok('API rate limits', last429 === 429);

// ---------------------------------------------------------------- form flows
async function fillForm(page) {
  await page.goto(`${BASE}/request-an-estimate?area=innisfil`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Continue' }).click();
  const summary = page.locator('[role="alert"]');
  await page.waitForTimeout(200);
  const focused = await page.evaluate(() => document.activeElement?.getAttribute('role'));
  ok('form: empty step shows focused error summary', (await summary.count()) > 0 && focused === 'alert');
  await page.getByLabel('Security camera installation').check();
  await page.getByLabel('Video doorbell installation').check();
  await page.locator('fieldset#field-cameraCount').getByLabel('2', { exact: true }).check();
  await page.locator('fieldset#field-sensorCount').getByLabel('None').check();
  await page.getByLabel('Yes, I have the equipment').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  ok('form: area prefilled from ?area=', (await page.locator('#field-area').inputValue()) === 'innisfil');
  await page.getByLabel('Detached house').check();
  await page.getByLabel('2 storeys').check();
  await page.getByLabel('Flexible / just researching').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Test Person');
  await page.locator('#field-email').fill('test@example.com');
  await page.getByLabel('Text message').check();
  await page.getByRole('button', { name: 'Continue' }).click();
  ok('form: phone required when text preferred', (await page.locator('#phone-error').count()) === 1);
  await page.locator('#field-phone').fill('416 555 0123');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.waitForTimeout(4200); // spam filter needs a human-plausible fill time
  console.log('  step:', await page.locator('p[aria-live]').innerText(), await page.locator('[role=alert]').allInnerTexts());
  ok('form: review step shown', (await page.getByRole('heading', { name: 'Review and send' }).count()) === 1);
  await page.getByRole('button', { name: /Send estimate request/ }).click();
}

const page = await ctx.newPage();
if (MOCK) {
  await fetch(`${MOCK}/__mode`, { method: 'POST', body: JSON.stringify({ fail: false }) });
  await fillForm(page);
  await page.getByRole('heading', { name: /request received/ }).waitFor({ timeout: 10000 });
  const text = await page.locator('[role="status"]').innerText();
  ok('form success: exact confirmation wording', text.includes('We’ve received your estimate request. We’ll contact you during business hours to discuss your needs and next steps. Final pricing may require photos or a site visit.'));
  const email = await (await fetch(`${MOCK}/__last`)).json();
  ok('form success: email delivered with details', email?.text?.includes('Municipality: Innisfil') && email.reply_to === 'test@example.com' && email.to[0] === 'info@knocktwice.ca', email?.subject);

  await fetch(`${MOCK}/__mode`, { method: 'POST', body: JSON.stringify({ fail: true }) });
  const p2 = await ctx.newPage();
  await fillForm(p2);
  await p2.getByRole('heading', { name: 'Your request was not sent' }).waitFor({ timeout: 10000 });
  ok('form provider failure: honest error, no success shown', (await p2.getByText('request received').count()) === 0 && (await p2.getByRole('link', { name: /Email info@knocktwice.ca/ }).count()) === 1);
  await fetch(`${MOCK}/__mode`, { method: 'POST', body: JSON.stringify({ fail: false }) });

  // No-JavaScript submission
  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const p3 = await nojs.newPage();
  await p3.goto(`${BASE}/request-an-estimate`);
  await p3.locator('input[name="services"][value="alarm"]').check();
  for (const [n, v] of [['cameraCount', 'none'], ['sensorCount', '5-8'], ['ownsEquipment', 'no'], ['propertyType', 'townhouse'], ['storeys', '3+'], ['timing', 'soon'], ['preferredContact', 'email']]) await p3.locator(`input[name="${n}"][value="${v}"]`).check();
  await p3.selectOption('select[name="area"]', 'hamilton');
  await p3.fill('input[name="name"]', 'No Script');
  await p3.fill('input[name="email"]', 'nojs@example.com');
  await Promise.all([p3.waitForURL('**/received'), p3.click('button[type="submit"]')]);
  ok('no-JS submission works and redirects without personal data in URL', p3.url().endsWith('/request-an-estimate/received'));
} else {
  await fillForm(page);
  await page.getByRole('heading', { name: 'Your request was not sent' }).waitFor({ timeout: 10000 });
  ok('form without email provider: honest "not sent" message', (await page.getByText('Online requests aren’t available right now').count()) === 1);
}

// ---------------------------------------------------------------- keyboard & nav
const k = await ctx.newPage();
await k.goto(BASE + '/');
await k.keyboard.press('Tab');
ok('keyboard: first Tab reaches skip link', (await k.evaluate(() => document.activeElement?.textContent)) === 'Skip to main content');
await k.keyboard.press('Enter');
ok('keyboard: skip link moves focus to main', (await k.evaluate(() => document.activeElement?.id)) === 'main');
await k.getByRole('button', { name: 'Services' }).focus();
await k.keyboard.press('Enter');
ok('keyboard: services menu opens', (await k.getByRole('button', { name: 'Services' }).getAttribute('aria-expanded')) === 'true');
await k.keyboard.press('Escape');
ok('keyboard: Escape closes menu and restores focus', (await k.getByRole('button', { name: 'Services' }).getAttribute('aria-expanded')) === 'false' && (await k.evaluate(() => document.activeElement?.textContent?.trim())) === 'Services');
const mob = await browser.newContext({ viewport: { width: 390, height: 844 } });
const m = await mob.newPage();
await m.goto(BASE + '/');
await m.getByRole('button', { name: 'Menu' }).click();
ok('mobile: menu opens with links', await m.getByRole('navigation', { name: 'Mobile' }).isVisible());
const overflow = await m.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
ok('mobile: no horizontal scroll on home', !overflow);
const smallTargets = await m.evaluate(() => [...document.querySelectorAll('button, .btn, input[type=checkbox], input[type=radio]')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.height && r.height < 24; }).length);
ok('mobile: interactive targets ≥ 24px (WCAG 2.5.8)', smallTargets === 0, `${smallTargets} small`);

// ---------------------------------------------------------------- map
const mp = await ctx.newPage();
const tileReqs = [];
mp.on('request', (r) => r.url().includes('tile.openstreetmap.org') && tileReqs.push(r.url()));
await mp.goto(BASE + '/service-areas/barrie', { waitUntil: 'networkidle' });
ok('map: no third-party requests before opt-in', tileReqs.length === 0);
ok('map: city name visible as text', await mp.getByRole('heading', { level: 1, name: /Barrie/ }).isVisible());
await mp.getByRole('button', { name: 'Show interactive map' }).click();
await mp.locator('.leaflet-container').waitFor({ timeout: 10000 });
await mp.waitForTimeout(1000);
const attribution = await mp.locator('.leaflet-control-attribution').innerText();
const centre = await mp.locator('.leaflet-tooltip').innerText();
ok('map: Leaflet loads on click, centred on municipality, with attribution', attribution.includes('OpenStreetMap') && centre.includes('Barrie') && tileReqs.length > 0, `${tileReqs.length} tile requests (tiles may not render offline)`);

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
