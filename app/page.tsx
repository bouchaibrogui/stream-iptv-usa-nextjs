import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair, { BoltMark } from '@/components/CtaPair';
import TrialBanner from '@/components/TrialBanner';
import { FULL_ARTICLES } from '@/lib/articles';
import { BASIC_PLANS, CHANNELS, HOME_FAQ, PREMIUM_PLANS } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Stream IPTV USA | Stream on Every Device',
  },
  description:
    'Stream IPTV in the USA on Firestick, Roku, Smart TV, Apple TV, Android, iPhone, PC and more: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. Free 24-hour trial.',
  alternates: { canonical: 'https://stream-iptv-usa.com/', languages: { en: 'https://stream-iptv-usa.com/' } },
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

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Stream IPTV USA Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K, on every device.',
  image: 'https://stream-iptv-usa.com/hero-stream-iptv-usa.jpg',
  brand: { '@type': 'Brand', name: 'Stream IPTV USA' },
  offers: [
    ...BASIC_PLANS.map((p) => ({ '@type': 'Offer', name: `Basic ${p.name}`, price: p.price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery })),
    ...PREMIUM_PLANS.map((p) => ({ '@type': 'Offer', name: `Premium ${p.name}`, price: p.price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery })),
  ],
};

const homeBreadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stream-iptv-usa.com/' }],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

/** Device-grid hero tiles: each device links to its own streaming guide. */
const DEVICE_TILES = [
  { name: 'Firestick', sub: 'Fire TV Stick & Cube', href: '/blog/stream-iptv-on-firestick', glyph: '▸' },
  { name: 'Roku', sub: 'Sticks & Roku TV', href: '/blog/stream-iptv-on-roku-usa', glyph: '●' },
  { name: 'Smart TV', sub: 'Samsung & LG', href: '/blog/stream-iptv-on-smart-tv-usa', glyph: '▭' },
  { name: 'Apple TV', sub: 'Apple TV 4K & HD', href: '/blog/stream-iptv-on-apple-tv-usa', glyph: '' },
  { name: 'Android TV', sub: 'Google TV & boxes', href: '/blog/stream-iptv-on-android-tv-usa', glyph: '▶' },
  { name: 'Nvidia Shield', sub: 'Shield TV & Pro', href: '/blog/stream-iptv-on-nvidia-shield-usa', glyph: '◆' },
  { name: 'Chromecast', sub: 'Cast to any TV', href: '/blog/stream-iptv-on-chromecast-usa', glyph: '◉' },
  { name: 'iPhone', sub: 'Watch on the go', href: '/blog/stream-iptv-on-iphone-usa', glyph: '▯' },
  { name: 'iPad', sub: 'Big-screen tablet', href: '/blog/stream-iptv-on-ipad-usa', glyph: '▯' },
  { name: 'Windows PC', sub: 'Laptop & desktop', href: '/blog/stream-iptv-on-windows-usa', glyph: '▦' },
  { name: 'Mac', sub: 'MacBook & iMac', href: '/blog/stream-iptv-on-mac-usa', glyph: '▦' },
  { name: 'Xbox', sub: 'Game console TV', href: '/blog/stream-iptv-on-xbox-usa', glyph: '✕' },
];

const TRUST = [
  { t: 'Try it before you pay', d: 'A free 24-hour trial with full Premium access — no card details. If the channels you care about are there and the picture holds up on your own TV, you have your answer.' },
  { t: 'Honest about what can go wrong', d: 'IPTV depends on your internet and your device. We say so plainly, we help you check your setup first, and the trial lets you find out for free instead of taking our word for it.' },
  { t: 'One login, every screen', d: 'Start on the living-room TV, continue on your phone on the train, finish on the laptop. Multi-device annual plans cover 2, 3 or 4 screens at the same time.' },
  { t: 'Real help on WhatsApp', d: 'Stuck on a step? Message us and a real person helps you install it, free — Firestick, Smart TV, phone, computer, whatever you own.' },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, homeBreadcrumbJsonLd]} />
      {/* HERO — dark coal device-grid */}
      <section className="relative overflow-hidden bg-coal-deep text-white">
        <Particles count={14} />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-amberx/60 bg-amberx/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amberx">
                <BoltMark className="h-3.5 w-3.5" /> Stream IPTV on every device
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
                Your TV, your phone, your laptop — <span className="text-amberx">one subscription</span> streams everywhere.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-300">
                Stream IPTV USA works on Firestick, Roku, Smart TV, Apple TV, Android, iPhone, iPad, Windows, Mac and Xbox — 57,000+ live channels, 185,000+ movies and 49,000+ series in up to 4K. Pick your device below and see how it works.
              </p>
              <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" dark className="mt-7 max-w-md" />
              <p className="mt-4 text-sm text-stone-400">No card details needed. 24 hours of full access. Pay only when you are 100% convinced.</p>
            </div>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <Image src="/hero-stream-iptv-usa.jpg" alt="Stream IPTV USA on Firestick, Smart TV, phone and laptop in the USA" width={1600} height={900} className="kenburns aspect-video w-full object-cover" priority />
              <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-10 text-sm font-semibold text-white">57,000+ channels · 185,000+ movies · 49,000+ series · from {'$'}19.99/month Premium</p>
            </div>
          </div>
          {/* Device grid */}
          <div className="mt-12">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-stone-400">Tap your device — read its streaming guide</p>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {DEVICE_TILES.map((d, i) => (
                <Link key={d.name} href={d.href} className="device-tile group rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-amberx hover:bg-white/10" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amberx to-ember text-xl font-black text-white">{d.glyph}</span>
                  <span className="mt-3 block font-display text-sm font-bold text-white group-hover:text-amberx">{d.name}</span>
                  <span className="mt-0.5 block text-xs text-stone-400">{d.sub}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST — warm, honest */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Why try us">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-coal sm:text-4xl">Worried about scams, buffering, or paying for something that does not work?</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center leading-relaxed text-stone-600">Fair worries — and the trial is the answer to all three. You test the real service, on your own device, on your own Wi-Fi, in the evening, before a single dollar changes hands.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {TRUST.map((c) => (
            <article key={c.t} className="card border-l-4 border-l-ember p-6">
              <h3 className="font-display text-lg font-bold text-coal">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{c.d}</p>
            </article>
          ))}
        </div>
      </section>

      {/* PRICING preview */}
      <section className="bg-white py-14" aria-label="Plans and prices">
        <div className="mx-auto max-w-7xl px-4">
          <p className="text-center text-xs font-bold uppercase tracking-[0.25em] text-ember">Plans &amp; prices</p>
          <h2 className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight text-coal sm:text-4xl">Basic from {'$'}14.99 · Premium from {'$'}19.99</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">Premium is the full service — 57,000+ channels, 4K/8K, all sports and PPV. Basic is the lighter plan — 10,000+ channels in HD/FHD. Every plan starts with the free 24-hour trial. <Link href="/plans" className="font-bold text-brand-dark">See the full comparison →</Link></p>
          <div className="mt-10"><PricingSection /></div>
        </div>
      </section>

      {/* HOW IT WORKS — device-first */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="How to start">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-coal sm:text-4xl">Streaming in three steps</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { n: '1', t: 'Start the free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed. Tell us your device and we send the right login and app for it.' },
            { n: '2', t: 'Install the player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV: IBO Player. Android TV: TiviMate. Phones and computers: IPTV Smarters Pro. Full steps on the install page.' },
            { n: '3', t: 'Watch on every screen', d: 'Log in and your channels, movies and series load. Test your most important channels in the evening, try a 4K movie, and decide after the trial — not before.' },
          ].map((s) => (
            <article key={s.n} className="card p-6 text-center">
              <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amberx to-ember font-display text-xl font-extrabold text-white">{s.n}</p>
              <h3 className="mt-4 font-display text-lg font-bold text-coal">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.d}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-stone-500">Need a hand? <Link href="/install" className="font-bold text-brand-dark">Install guides for every device →</Link> or <Link href="/installation-help" className="font-bold text-brand-dark">free installation help →</Link></p>
      </section>

      {/* LATEST GUIDES */}
      <section className="bg-white py-14" aria-label="Latest guides">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-ember">Device guides</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-coal sm:text-4xl">How to stream on your device</h2>
            </div>
            <Link href="/blog" className="font-bold text-brand-dark">All 20 guides →</Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {FULL_ARTICLES.slice(0, 6).map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>

      {/* CHANNELS */}
      <section className="mx-auto max-w-7xl px-4 py-14" aria-label="Channels">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-coal sm:text-4xl">The channels USA viewers ask for first</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">Local networks, sports and premium channels — all inside one subscription, on any device.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {CHANNELS.map((c) => (
            <span key={c} className="rounded-full border border-ember/40 bg-white px-4 py-1.5 text-sm font-semibold text-brand-dark">{c}</span>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-stone-500">Want the full picture? <Link href="/4kmedia-tv" className="font-bold text-brand-dark">See what the service includes →</Link></p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 pb-4 pt-2" aria-label="Frequently asked questions">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-coal sm:text-4xl">Questions, answered honestly</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.slice(0, 6).map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-coal">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <TrialBanner title="Pick your device. Try it free tonight." text="Start a free 24-hour trial and follow the guide for your device — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced." />
    </>
  );
}
