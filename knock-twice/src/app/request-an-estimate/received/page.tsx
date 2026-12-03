import Link from 'next/link';
import type { Metadata } from 'next';
import { business } from '@/config/business';
import { ESTIMATE_CONFIRMATION } from '@/content/estimateCopy';
import { Eyebrow } from '@/components/ui';

export const metadata: Metadata = { title: 'Request received', robots: { index: false, follow: false } };

export default function Received() {
  return (
    <section className="wrap max-w-3xl py-24">
      <Eyebrow>Estimate request</Eyebrow>
      <h1 className="mt-5 text-[2.6rem]">Thank you — request received.</h1>
      <p className="mt-5 text-[1.15rem]">{ESTIMATE_CONFIRMATION}</p>
      {business.responseStatement && <p className="mt-3 text-muted">{business.responseStatement}</p>}
      <p className="mt-8">
        <Link href="/resources/preparing-for-installation" className="link font-bold">
          How to prepare for an installation
        </Link>
      </p>
    </section>
  );
}
