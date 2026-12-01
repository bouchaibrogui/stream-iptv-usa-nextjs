import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for Stream IPTV USA: how subscriptions, the free 24-hour trial, refunds, and support work, and what we expect from customers.',
  alternates: { canonical: 'https://stream-iptv-usa.com/terms-of-service', languages: { en: 'https://stream-iptv-usa.com/terms-of-service' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Terms of Service', '/terms-of-service')} />
      <h1 className="text-4xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        By using stream-iptv-usa.com, starting a free trial, or buying a subscription, you agree to these terms. Please read them before you order. If you do not agree, do not use the service.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">The service</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Stream IPTV USA sells IPTV subscriptions for personal, non-commercial viewing in the USA. Plans are listed on our <Link href="/plans" className="font-bold text-brand-dark">plans page</Link>: Basic from $14.99 per month and Premium from $19.99 per month, with multi-device annual plans available. Channel lists, VOD libraries, and picture quality depend on the plan you choose and can change over time as channels and libraries are updated.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Free 24-hour trial</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Every new customer can start with a free 24-hour trial, with no card details needed. The trial lets you test the service on your own TV and internet before you pay. One trial per household. After the trial ends, the service stops unless you buy a plan.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your account and devices</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Your login details are for your household only. Do not share them publicly or resell them. A 1-device plan covers one device at a time; 2-, 3-, and 4-device annual plans cover that many devices at the same time. Using a plan on more devices than it covers may interrupt playback. Keep your login details safe and tell us on WhatsApp right away if you think someone else is using them.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Fair use and acceptable use</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Use the service for normal personal viewing only. Do not restream, record for redistribution, or use the service in a way that breaks the law in your country. We may suspend an account that is shared widely, resold without a reseller agreement, or used to abuse the service, after first trying to contact you.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Payments and refunds</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Payment is confirmed on WhatsApp before activation. If the service does not work and our support team cannot fix it, you can request a refund as described in our <Link href="/refund-policy" className="font-bold text-brand-dark">refund policy</Link>.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Support</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Support is available on WhatsApp at +212 604 034 330 and by email at info@stream-iptv-usa.com, including free installation help. See the <Link href="/installation-help" className="font-bold text-brand-dark">installation help page</Link> for setup guides by device.
      </p>
      <p className="mt-6 text-sm text-slate-500">Last updated: November 2026.</p>
    </article>
  );
}
