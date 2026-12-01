import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import InstallGuide from '@/components/InstallGuide';
import TrialBanner from '@/components/TrialBanner';

export const metadata: Metadata = {
  title: 'Install IPTV — Guide for Every Device',
  description:
    'Install IPTV in under 5 minutes: Firestick, Smart TV, Android, iPhone, Apple TV, Windows and Mac. Step-by-step setup plus free remote installation via WhatsApp.',
  alternates: { canonical: 'https://stream-iptv-usa.com/install', languages: { en: 'https://stream-iptv-usa.com/install' } },
};

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to install IPTV on Firestick',
  description: 'Install IBO Pro Player on Firestick via Downloader (ask on WhatsApp for the current code) and activate your Stream IPTV USA playlist.',
  step: [
    { '@type': 'HowToStep', text: "Settings → My Fire TV → Developer Options → turn on 'Apps from Unknown Sources'." },
    { '@type': 'HowToStep', text: 'Install the Downloader app from the Amazon Appstore and open it.' },
    { '@type': 'HowToStep', text: 'Download IBO Pro Player via Downloader (ask on WhatsApp for the current code) and press Go to start the download.' },
    { '@type': 'HowToStep', text: 'Install IBO Pro Player, open the app and copy the MAC address + key shown on screen.' },
    { '@type': 'HowToStep', text: 'Send the MAC + key to us on WhatsApp — we activate your playlist, then restart the app.' },
  ],
};

export default function InstallPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={[howToJsonLd, breadcrumbJsonLd('Install IPTV', '/install')]} />
      <p className="mx-auto w-fit rounded-full border border-brand/50 px-4 py-1 text-xs font-bold tracking-widest text-brand-dark">INSTALLATION GUIDES</p>
      <h1 className="mt-4 text-center text-4xl font-bold text-slate-900">Install IPTV on every device</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Pick your device below — follow the step-by-step guide. Most installs take under 5 minutes. Need help? Our team installs it for you over WhatsApp, free.
      </p>
      <p className="mt-4 text-center text-sm text-slate-500">
        Recommended app: <strong className="text-slate-900">IBO Pro Player</strong> — via Downloader (ask on WhatsApp for the current code)
      </p>
      <InstallGuide />
      <TrialBanner title="New here? Try free first" text="Start a free 24-hour trial and follow this guide to test it on your own device — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced." />
    </div>
  );
}
