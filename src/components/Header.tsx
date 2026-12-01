'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';
import { BoltMark } from '@/components/CtaPair';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/install', label: 'Install' },
  { href: '/installation-help', label: 'Devices' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Guides' },
  { href: '/contact', label: 'Contact' },
];

function HeaderCtas({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <a href={BUY_LINK} onClick={onNavigate} className="btn-buy flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold sm:text-sm">
        <BoltMark className="h-3.5 w-3.5" />
        BUY NOW
      </a>
      <a
        href={TRIAL_LINK}
        onClick={onNavigate}
        className="flex items-center justify-center gap-1.5 rounded-full border-2 border-white/40 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:border-white sm:text-sm"
      >
        FREE TRIAL
      </a>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-coal-deep text-white shadow-lg">
      {/* Sticky banner — trial-only (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-amberx via-ember to-ember px-4 py-2 text-center text-xs font-bold tracking-wide text-white sm:text-sm"
      >
        <BoltMark className="h-4 w-4" />
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Stream IPTV USA home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amberx to-ember text-xl font-black text-white">▶</span>
          <span className="leading-none">
            <span className="block font-display text-lg font-extrabold tracking-tight">STREAM <span className="text-amberx">IPTV</span> USA</span>
            <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-400">Every device · One subscription</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-display text-sm font-bold uppercase tracking-wider ${pathname === n.href ? 'text-amberx' : 'text-stone-300 hover:text-white'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden sm:block">
          <HeaderCtas />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg border-2 border-white/25 px-3 py-2 font-bold text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-coal px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display font-bold uppercase tracking-wider text-white">
              {n.label}
            </Link>
          ))}
          <div className="mt-3">
            <HeaderCtas onNavigate={() => setOpen(false)} />
          </div>
        </nav>
      )}
    </header>
  );
}
