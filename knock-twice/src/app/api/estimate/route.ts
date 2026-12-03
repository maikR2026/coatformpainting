import { NextResponse, type NextRequest } from 'next/server';
import { estimateSchema, formDataToInput, labelFor, areaOptions, options, summarize } from '@/lib/estimate';
import { sendEstimateEmail } from '@/lib/email';
import { rateLimit } from '@/lib/rateLimit';
import { business } from '@/config/business';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 32 * 1024;
const MIN_FILL_MS = 4000; // humans can't complete four steps faster than this

type ApiError = 'invalid' | 'rate_limited' | 'too_large' | 'forbidden' | 'delivery_unavailable' | 'delivery_failed' | 'bad_request';

function clientIp(req: NextRequest) {
  return req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

export async function POST(req: NextRequest) {
  const isForm = !(req.headers.get('content-type') || '').includes('application/json');
  const respond = (status: number, body: { ok: boolean; error?: ApiError; fields?: Record<string, string>; retryAfter?: number }) => {
    if (isForm) {
      // No-JavaScript fallback: redirect to a result page. Never put customer data in the URL.
      const target = body.ok ? '/request-an-estimate/received' : `/request-an-estimate/not-sent?reason=${body.error ?? 'bad_request'}`;
      return NextResponse.redirect(new URL(target, req.url), 303);
    }
    return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
  };

  // Same-origin check (browsers send Origin on POST).
  const origin = req.headers.get('origin');
  if (origin) {
    const allowed = [req.headers.get('x-forwarded-host'), req.headers.get('host')].filter(Boolean);
    let originHost = '';
    try {
      originHost = new URL(origin).host;
    } catch {
      /* "null" or malformed origin */
    }
    if (!allowed.includes(originHost)) return respond(403, { ok: false, error: 'forbidden' });
  }

  const length = Number(req.headers.get('content-length') || 0);
  if (length > MAX_BYTES) return respond(413, { ok: false, error: 'too_large' });

  const ip = clientIp(req);
  const burst = rateLimit(`estimate:${ip}`, 5, 10 * 60_000);
  const daily = rateLimit(`estimate-day:${ip}`, 20, 24 * 60 * 60_000);
  if (!burst.ok || !daily.ok) return respond(429, { ok: false, error: 'rate_limited', retryAfter: Math.max(burst.retryAfter, daily.retryAfter) });

  let raw: Record<string, unknown>;
  let trap = '';
  let startedAt = 0;
  try {
    const text = await req.text();
    if (text.length > MAX_BYTES) return respond(413, { ok: false, error: 'too_large' });
    if (isForm) {
      const fd = new URLSearchParams(text);
      const form = new FormData();
      for (const [k, v] of fd) form.append(k, v);
      raw = formDataToInput(form);
      trap = fd.get('website') || '';
      startedAt = Number(fd.get('startedAt') || 0);
    } else {
      const json = JSON.parse(text) as Record<string, unknown>;
      if (!json || typeof json !== 'object' || Array.isArray(json)) throw new Error('shape');
      const { website, startedAt: s, ...rest } = json;
      raw = rest;
      trap = typeof website === 'string' ? website : '';
      startedAt = typeof s === 'number' ? s : 0;
    }
  } catch {
    return respond(400, { ok: false, error: 'bad_request' });
  }

  // Spam heuristics: hidden honeypot filled, or submitted implausibly fast.
  // We return a generic success so bots learn nothing, and send nothing.
  if (trap || (startedAt && Date.now() - startedAt < MIN_FILL_MS)) {
    console.warn('[estimate] submission discarded by spam filter');
    return respond(200, { ok: true });
  }

  const parsed = estimateSchema.safeParse(raw);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? 'form');
      if (!fields[key]) fields[key] = issue.message;
    }
    return respond(400, { ok: false, error: 'invalid', fields });
  }

  const d = parsed.data;
  const area = labelFor(areaOptions(), d.area);
  const services = d.services.map((s) => labelFor(options.services, s)).join(', ');
  const result = await sendEstimateEmail({
    subject: `Estimate request: ${services} — ${area}`,
    replyTo: d.email,
    text: `New estimate request from ${business.domain}\n\n${summarize(d)}\n\n— Sent by the website estimate form. Reply to this email to answer the customer.`,
  });

  if (!result.ok) {
    return respond(result.reason === 'not_configured' ? 503 : 502, {
      ok: false,
      error: result.reason === 'not_configured' ? 'delivery_unavailable' : 'delivery_failed',
    });
  }
  return respond(200, { ok: true });
}

export function GET() {
  return NextResponse.json({ ok: false, error: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });
}
