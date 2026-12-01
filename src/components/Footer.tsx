import Link from 'next/link';
import { EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';
import CtaPair, { BoltMark } from '@/components/CtaPair';

const DEVICE_LINKS = [
  { href: '/blog/stream-iptv-on-firestick', label: 'Stream on Firestick' },
  { href: '/blog/stream-iptv-on-roku-usa', label: 'Stream on Roku' },
  { href: '/blog/stream-iptv-on-smart-tv-usa', label: 'Stream on Smart TV' },
  { href: '/blog/stream-iptv-on-apple-tv-usa', label: 'Stream on Apple TV' },
  { href: '/blog/stream-iptv-on-android-tv-usa', label: 'Stream on Android TV' },
  { href: '/blog/stream-iptv-on-xbox-usa', label: 'Stream on Xbox' },
];

export default function Footer() {
  return (
    <footer className="bg-coal-deep text-stone-300">
      {/* Footer CTA band — stacked Buy on top, Free Trial underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-4 py-12 text-center">
          <BoltMark className="mx-auto h-10 w-10 text-amberx" />
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-white">Try before you pay</h2>
          <p className="mx-auto mt-2 max-w-xl text-stone-300">
            Test every channel, every movie and every game free for 24 hours — no card details needed. Pay only when you are 100% convinced.
          </p>
          <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
          <p className="mt-4 text-xs text-stone-400">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amberx to-ember text-xl font-black text-white">▶</span>
            <span className="font-display text-lg font-extrabold text-white">STREAM <span className="text-amberx">IPTV</span> USA</span>
          </span>
          <p className="mt-4 text-sm leading-relaxed text-stone-400">
            Stream IPTV in the USA on every device you own — 57,000+ live channels, 185,000+ movies and 49,000+ series in Full HD, 4K and 8K.
          </p>
        </div>
        <nav aria-label="Stream on your device">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Stream on your device</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {DEVICE_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Support</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About Stream IPTV USA</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/install" className="hover:text-white">Install guides</Link></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Device guides</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">Contact us</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href={waLink('hello stream-iptv-usa.com, I need help.')} className="hover:text-white">WhatsApp — free trial &amp; support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            <li><Link href="/contact" className="hover:text-white">Contact page</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white">Terms of service</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-stone-400">
        © 2026 Stream IPTV USA. All rights reserved. Stream IPTV USA is an independent IPTV guide website and is not affiliated with any provider brand, channel owner, or device maker. All trademarks belong to their respective owners.
      </div>
    </footer>
  );
}
