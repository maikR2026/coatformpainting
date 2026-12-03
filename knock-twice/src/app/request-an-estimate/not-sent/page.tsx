import Link from 'next/link';
import type { Metadata } from 'next';
import { business } from '@/config/business';
import { Eyebrow } from '@/components/ui';

export const metadata: Metadata = { title: 'Request not sent', robots: { index: false, follow: false } };

const messages: Record<string, string> = {
  invalid: 'Some answers were missing or not in the expected format, so nothing was sent. Please go back and check the form.',
  rate_limited: 'We received several requests from your connection in a short time. Please wait a few minutes and try again.',
  delivery_unavailable: 'Online requests aren’t available right now, so nothing was sent.',
  delivery_failed: 'Something went wrong while sending, so we can’t confirm we received your request.',
};

export default async function NotSent({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  const { reason } = await searchParams;
  const msg = (reason && messages[reason]) || 'Your request could not be sent.';
  return (
    <section className="wrap max-w-3xl py-24">
      <Eyebrow>Estimate request</Eyebrow>
      <h1 className="mt-5 text-[2.6rem]">Your request was not sent</h1>
      <p className="mt-5 text-[1.15rem]">{msg}</p>
      <p className="mt-4">
        Please email us at{' '}
        <a className="link font-bold" href={`mailto:${business.email}`}>
          {business.email}
        </a>{' '}
        with what you need and where you live, or{' '}
        <Link href="/request-an-estimate" className="link">
          try the form again
        </Link>
        .
      </p>
    </section>
  );
}
