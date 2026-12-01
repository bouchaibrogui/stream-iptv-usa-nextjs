import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for Stream IPTV USA: what information we collect when you contact us on WhatsApp or email, how we use it, and how to ask us to delete it.',
  alternates: { canonical: 'https://stream-iptv-usa.com/privacy-policy', languages: { en: 'https://stream-iptv-usa.com/privacy-policy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Privacy Policy', '/privacy-policy')} />
      <h1 className="text-4xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Stream IPTV USA respects your privacy. This page explains what information we collect, why we collect it, and what you can ask us to do with it. If you have any question about this policy, contact us on <Link href="/contact" className="font-bold text-brand-dark">WhatsApp</Link> or at info@stream-iptv-usa.com.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Information you give us</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        When you message us on WhatsApp or email us, you share your name, phone number or email address, and whatever you write in the message — for example your device type, the plan you want, or a problem you need fixed. We use that information only to answer you, activate a trial or subscription, and help with installation and support. We do not sell your contact details to anyone, and we do not share them with advertisers.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Information collected automatically</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Like most websites, our hosting may log basic technical information such as the pages you visit, the time of the visit, and your browser type, to keep the site running and to understand which guides readers find useful. We do not use that information to identify you personally.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Cookies</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site may use a small number of cookies to remember your preferences, such as the Basic or Premium pricing view. You can clear cookies in your browser settings at any time; the site keeps working without them.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your rights</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You can ask us at any time to show you the information we hold about you, correct it, or delete it. Message us on WhatsApp or email info@stream-iptv-usa.com and we will handle your request. We keep order and support messages only as long as needed to provide the service and handle refunds under our <Link href="/refund-policy" className="font-bold text-brand-dark">refund policy</Link>.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Children</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        This site is intended for adults. If you are under 18, please ask a parent or guardian before contacting us or ordering a subscription.
      </p>
      <p className="mt-6 text-sm text-slate-500">Last updated: November 2026.</p>
    </article>
  );
}
