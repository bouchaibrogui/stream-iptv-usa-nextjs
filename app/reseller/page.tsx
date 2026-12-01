import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ResellerSection from '@/components/ResellerSection';
import TrialBanner from '@/components/TrialBanner';

export const metadata: Metadata = {
  title: 'IPTV Reseller — Basic & Premium',
  description:
    'Become an IPTV reseller in the USA: Basic credits from $20 and Premium credits from $40 for 12 credits. Minimum order 120 credits. White-label panel, support.',
  alternates: { canonical: 'https://stream-iptv-usa.com/reseller', languages: { en: 'https://stream-iptv-usa.com/reseller' } },
};

const resellerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Stream IPTV USA Reseller Credits',
  description: 'IPTV reseller credits: 1 credit = 1 month = 1 device. Basic and Premium panels.',
  image: 'https://stream-iptv-usa.com/logo-stream-iptv-usa.svg',
  brand: { '@type': 'Brand', name: 'Stream IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Basic 12 credits', price: '20', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 120 credits', price: '200', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 240 credits', price: '400', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 credits', price: '40', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 120 credits', price: '400', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 240 credits', price: '800', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

export default function ResellerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[resellerJsonLd, breadcrumbJsonLd('Reseller Program', '/reseller')]} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Basic &amp; Premium Credits</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Start your own IPTV business with our reseller panel. One credit equals one month for one device. Sell subscriptions, manage customers and earn on every line — with a white-label system for sub-resellers on Premium.
      </p>
      <div className="mt-10"><ResellerSection /></div>
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-2xl text-slate-900">How reseller sales work</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="card p-5"><h3 className="text-base text-slate-900">1. Buy credits</h3><p className="mt-1 text-sm text-slate-500">Order at least 120 credits on WhatsApp. Basic $20 per 12 credits, Premium $40 per 12 credits. A 120-credit order costs $200 on Basic or $400 on Premium; 240 credits cost $400 on Basic or $800 on Premium.</p></div>
          <div className="card p-5"><h3 className="text-base text-slate-900">2. Create lines</h3><p className="mt-1 text-sm text-slate-500">Use your panel to create 1-, 3-, 6- or 12-month lines for your customers in seconds.</p></div>
          <div className="card p-5"><h3 className="text-base text-slate-900">3. Earn &amp; grow</h3><p className="mt-1 text-sm text-slate-500">Set your own reseller prices and keep the margin. Premium adds sub-resellers under your panel.</p></div>
        </div>
      </section>
      <TrialBanner title="Try the service yourself first" text="Get a free 24-hour trial and test the quality your customers get — every channel, every movie, every game. No card details needed." />
    </div>
  );
}
