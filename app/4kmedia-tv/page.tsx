import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import PricingSection from '@/components/PricingSection';
import TrialBanner from '@/components/TrialBanner';
import CtaPair from '@/components/CtaPair';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Stream IPTV USA — 4K Sports & PPV',
  description:
    'Stream IPTV USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://stream-iptv-usa.com/4kmedia-tv', languages: { en: 'https://stream-iptv-usa.com/4kmedia-tv' } },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Stream IPTV USA — Premium IPTV Subscription',
  description:
    'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with NFL, NBA, UFC PPV, Champions League, HBO, Showtime and Starz.',
  image: 'https://stream-iptv-usa.com/hero-stream-iptv-usa.jpg',
  brand: { '@type': 'Brand', name: 'Stream IPTV USA' },
  offers: [
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const DEVICES = [
  'Amazon Firestick & Fire TV',
  'Samsung & LG Smart TV',
  'Android TV & Google TV',
  'Apple TV 4K',
  'Android & iOS phones and tablets',
  'Windows & Mac',
  'MAG, Enigma2 & Formuler boxes',
  'Nvidia Shield TV',
];

export default function FourKMediaTvPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[productJsonLd, faqJsonLd, breadcrumbJsonLd('4K IPTV TV', '/4kmedia-tv')]} />
      <p className="mx-auto w-fit rounded-full border border-brand/50 px-4 py-1 text-xs font-bold tracking-widest text-brand-dark">THE SERVICE</p>
      <h1 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
        Stream IPTV USA — one subscription, every game, every movie, every channel
      </h1>
      <p className="mx-auto mt-4 max-w-3xl text-center text-lg leading-relaxed text-slate-600">
        Stream IPTV USA is a premium IPTV service built for American viewers who want the top tier:
        57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — with
        the NFL, NBA, UFC pay-per-view, boxing, the Champions League and the premium channels
        (HBO, Showtime, Starz) included in the Premium plan. One login, every screen you own,
        and a free 24-hour trial before you pay a dollar.
      </p>
      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl">
        <Image src="/hero-stream-iptv-usa.jpg" alt="Stream IPTV USA — 4K sports and movies at home" width={1600} height={900} className="w-full object-cover" priority />
      </div>
      <div className="mt-8">
        <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto max-w-sm" />
        <p className="mt-3 text-center text-sm text-slate-500">No card details needed. Test every channel on your own TV first.</p>
      </div>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">What you get with Stream IPTV USA</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: '57,000+ live channels', d: 'Local US networks — ABC, NBC, CBS, FOX — plus ESPN, NFL Network, NBA TV, TNT, TBS, AMC, FX, regional sports networks and international channels from the UK, Canada, Latin America and Europe.' },
            { t: '185,000+ movies & 49,000+ series', d: 'A video-on-demand library that keeps growing: new releases, classics, box sets and full seasons, ready to stream in up to 4K with no extra rental fees.' },
            { t: 'Every big game, live in 4K', d: 'NFL Sunday Ticket-style coverage across CBS, FOX, NBC and ESPN, NBA League Pass-style games, MLB, NHL, March Madness, the Super Bowl, and the Champions League — plus UFC and boxing pay-per-view included in Premium.' },
            { t: 'Premium channels included', d: 'HBO, Showtime, Starz and Cinemax come with the Premium plan — the shows and movies other services charge extra for, in one subscription.' },
            { t: '4K and 8K picture', d: 'Premium streams in HD, Full HD, 4K and 8K where the channel supports it. A wired connection or strong Wi-Fi (25 Mbps or more for 4K) keeps the picture sharp on game night.' },
            { t: 'Help on WhatsApp', d: 'Real help around the clock: activation in minutes, free remote installation on your device, and a person who answers when a channel needs a fix.' },
          ].map((c) => (
            <div key={c.t} className="card p-6">
              <h3 className="text-lg font-bold text-slate-900">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Channels USA viewers ask for first</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          The networks, sports channels and premium channels that come up in every trial request —
          all inside one subscription.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {CHANNELS.map((c) => (
            <span key={c} className="rounded-full border border-brand/40 bg-slate-100 px-4 py-1.5 text-sm font-semibold text-brand-dark">{c}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Plans &amp; prices</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Premium is the full service — 4K/8K, all sports and PPV, HBO, Showtime and Starz — from
          $19.99 for one month, or $99.99 for a full year (about $8.33 a month). Basic starts at
          $14.99 a month with 10,000+ channels in HD/FHD. Multi-device years cover the whole
          household: 2 devices $159.99, 3 devices $224.99, 4 devices $269.99 on Premium.
        </p>
        <div className="mt-8"><PricingSection /></div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Every plan starts with a free 24-hour trial. See the full comparison on the{' '}
          <Link href="/plans" className="font-bold text-brand-dark">plans page</Link>.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Works on every device you own</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEVICES.map((d) => (
            <div key={d} className="card p-4 text-center text-sm font-semibold text-slate-700">{d}</div>
          ))}
        </div>
        <p className="mt-6 text-center text-slate-600">
          Setup takes about five minutes — Firestick with IBO Pro Player via Downloader (ask on
          WhatsApp for the current code), Smart TV with IBO Player, Android TV with TiviMate, or
          IPTV Smarters Pro on phones and computers. Full steps on the{' '}
          <Link href="/install" className="font-bold text-brand-dark">install page</Link>, and
          free help on the <Link href="/installation-help" className="font-bold text-brand-dark">installation help page</Link>.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">How the free trial works</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            { n: '1', t: 'Message us on WhatsApp', d: 'Tap the trial button and send the prefilled message — no card details, no forms.' },
            { n: '2', t: 'We activate you in minutes', d: 'You get your login details and the app to install for your device, with free setup help if you want it.' },
            { n: '3', t: 'Watch everything for 24 hours', d: 'Test your channels in the evening, a 4K movie, and the game that matters to you. Pay only if you are convinced.' },
          ].map((s) => (
            <div key={s.n} className="card p-5">
              <p className="font-display text-3xl font-bold grad-text">{s.n}</p>
              <h3 className="mt-1 text-base font-bold text-slate-900">{s.t}</h3>
              <p className="mt-1 text-sm text-slate-500">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-4xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-6 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14">
        <TrialBanner title="Try Stream IPTV USA free for 24 hours" text="Every channel, every sport, every movie — on your own TV, before you pay anything. No card details needed." />
      </div>
      <p className="mt-8 text-center text-sm text-slate-500">
        Want to sell Stream IPTV USA? See the <Link href="/reseller" className="font-bold text-brand-dark">reseller program</Link> — 12 Premium credits for $40, minimum order 120 credits.
      </p>
    </div>
  );
}
