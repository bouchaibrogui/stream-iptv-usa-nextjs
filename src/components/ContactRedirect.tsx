'use client';

import { useEffect } from 'react';
import { EMAIL, WHATSAPP_DISPLAY, waLink } from '@/lib/site';

export default function ContactRedirect() {
  const link = waLink('hello stream-iptv-usa.com, I need help.');
  useEffect(() => {
    const t = setTimeout(() => { window.location.href = link; }, 4000);
    return () => clearTimeout(t);
  }, [link]);
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Connecting you to WhatsApp…</h1>
      <p className="mt-4 text-lg text-slate-600">Our team is one click away, around the clock. If nothing happens automatically, tap the button below.</p>
      <a href={link} className="grad-btn mt-8 inline-block rounded-full px-8 py-4 text-lg font-bold">
        OPEN WHATSAPP CHAT
      </a>
      <p className="mt-8 text-slate-600">{WHATSAPP_DISPLAY}</p>
      <p className="mt-1"><a href={`mailto:${EMAIL}`} className="text-brand-dark">{EMAIL}</a></p>
      <p className="mt-6 text-sm text-slate-500">You will be redirected to WhatsApp in a few seconds.</p>
    </div>
  );
}
