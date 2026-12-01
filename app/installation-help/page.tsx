import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Link from 'next/link';
import CtaPair, { BoltMark } from '@/components/CtaPair';
import { DEVICES, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Installation Help — 13 Devices',
  description:
    'Free installation help for 13 devices: Firestick, Smart TV, Android, iPhone, Apple TV, Mac, Windows, MAG, Enigma2, Formuler, Shield and Roku. Support on WhatsApp.',
  alternates: { canonical: 'https://stream-iptv-usa.com/installation-help', languages: { en: 'https://stream-iptv-usa.com/installation-help' } },
};

export default function InstallationHelpPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Installation Help', '/installation-help')} />
      <h1 className="text-center font-display text-4xl font-black uppercase tracking-tight text-navy-deep">Installation help</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Free remote installation on all 13 of these devices. Our team speaks English — pick your device and follow the guide, or send a message and we install it for you.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DEVICES.map((d) => (
          <article key={d.id} className="flex flex-col rounded-2xl border border-slate-200 border-l-4 border-l-electric bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-black uppercase tracking-wide text-navy-deep">{d.name}</h2>
            <p className="mt-1 text-sm text-slate-500">{d.note}</p>
            <p className="mt-2 text-sm"><span className="font-semibold text-brand-dark">App:</span> <span className="text-slate-600">{d.app}</span></p>
            <p className="mt-3 text-sm">
              <Link href="/install" className="font-bold text-brand-dark">View the step-by-step guide →</Link>
              {' · '}
              <a href={waLink(`hello stream-iptv-usa.com, please help me install IPTV on my ${d.name}.`)} className="font-bold text-brand-dark">Free installation help →</a>
            </p>
            <CtaPair buyLabel="BUY NOW" trialLabel="FREE TRIAL — 24H FREE" className="mt-4" />
          </article>
        ))}
      </div>
      <section className="mt-14 rounded-2xl bg-navy-deep p-8 text-center text-white sm:p-10" aria-label="Get started">
        <BoltMark className="mx-auto h-9 w-9 text-electric-light" />
        <h2 className="mt-3 font-display text-2xl font-black uppercase tracking-tight sm:text-3xl">Got your device ready?</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-300">Buy a subscription and we install it for you free — or test everything first with a free 24-hour trial, no card details needed.</p>
        <CtaPair dark buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START MY FREE 24-HOUR TRIAL" className="mx-auto mt-6 max-w-sm" />
      </section>
    </div>
  );
}
