import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import TrialBanner from '@/components/TrialBanner';
import { BASIC_PLANS, HOME_FAQ, PREMIUM_PLANS } from '@/lib/site';

export const metadata: Metadata = {
  title: 'IPTV Plans & Prices USA',
  description:
    'IPTV prices in the USA: Basic from $14.99/month and Premium from $19.99/month. 57,000+ channels, 185,000 VOD, 4K/8K, all sports and PPV. Free 24-hour trial.',
  alternates: { canonical: 'https://stream-iptv-usa.com/plans', languages: { en: 'https://stream-iptv-usa.com/plans' } },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const offerFor = (tier: 'Basic' | 'Premium', p: { name: string; months: string; price: number }) => ({
  '@type': 'Offer',
  name: `${tier} ${p.name}`,
  price: p.price.toFixed(2),
  priceCurrency: 'USD',
  availability: 'https://schema.org/InStock',
  shippingDetails: digitalDelivery,
});

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Stream IPTV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://stream-iptv-usa.com/hero-stream-iptv-usa.jpg',
  brand: { '@type': 'Brand', name: 'Stream IPTV USA' },
  offers: [
    ...BASIC_PLANS.map((p) => offerFor('Basic', p)),
    ...PREMIUM_PLANS.map((p) => offerFor('Premium', p)),
  ],
};

export default function PlansPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('Plans & Pricing', '/plans')]} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Plans &amp; prices</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Basic or Premium — flip the switch and every price updates. Every plan includes a free 24-hour trial, no card details needed, and WhatsApp support.
      </p>
      <div className="mt-10"><PricingSection /></div>
      <TrialBanner title="Still unsure? Try before you pay" />
      <section className="mx-auto mt-14 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Basic vs Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[#eff6ff] text-left text-brand-dark"><th className="border border-slate-200 p-3">Feature</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Live channels</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">57,000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Movies &amp; series (VOD)</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">185,000</td></tr>
              <tr><td className="border border-slate-200 p-3">Quality</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Sports &amp; PPV</td><td className="border border-slate-200 p-3">NFL / NBA / Champions League</td><td className="border border-slate-200 p-3">All sports &amp; PPV</td></tr>
              <tr><td className="border border-slate-200 p-3">Adult 18+</td><td className="border border-slate-200 p-3">No</td><td className="border border-slate-200 p-3">Optional</td></tr>
              <tr><td className="border border-slate-200 p-3">12 months</td><td className="border border-slate-200 p-3">$59.99</td><td className="border border-slate-200 p-3">$99.99</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
