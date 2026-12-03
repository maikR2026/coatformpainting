import 'server-only';
import { business } from '@/config/business';

export type DeliveryResult = { ok: true } | { ok: false; reason: 'not_configured' | 'failed' };

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 200);

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.ESTIMATE_FROM_EMAIL);
}

/** Sends the estimate notification to the business inbox via Resend's HTTPS API. */
export async function sendEstimateEmail(opts: { subject: string; text: string; replyTo: string }): Promise<DeliveryResult> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ESTIMATE_FROM_EMAIL;
  const to = process.env.ESTIMATE_TO_EMAIL || business.email;
  if (!key || !from) return { ok: false, reason: 'not_configured' };

  const base = (process.env.RESEND_API_BASE_URL || 'https://api.resend.com').replace(/\/$/, '');
  try {
    const res = await fetch(`${base}/emails`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: oneLine(opts.replyTo),
        subject: oneLine(opts.subject),
        text: opts.text,
        html: `<pre style="font:15px/1.5 -apple-system,Segoe UI,sans-serif;white-space:pre-wrap">${escapeHtml(opts.text)}</pre>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Log status only — never log the request body (customer data) or the key.
      console.error(`[estimate] email provider responded ${res.status}`);
      return { ok: false, reason: 'failed' };
    }
    return { ok: true };
  } catch (err) {
    console.error('[estimate] email delivery error:', err instanceof Error ? err.name : 'unknown');
    return { ok: false, reason: 'failed' };
  }
}
