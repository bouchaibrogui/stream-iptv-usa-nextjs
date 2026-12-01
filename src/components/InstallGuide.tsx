'use client';

import { useState } from 'react';
import { DEVICES, waLink } from '@/lib/site';
import CtaPair, { BoltMark } from '@/components/CtaPair';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose your device">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded-lg px-4 py-2 text-sm font-bold ${selected.id === d.id ? 'bg-navy-deep text-white' : 'border-2 border-navy/15 text-slate-600 hover:border-navy/40'}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Step-by-step guide">
          <div className="bg-navy-deep px-6 py-4 text-white">
            <p className="text-xs font-black uppercase tracking-widest text-electric-light">Recommended app: {selected.app}</p>
            <h2 className="mt-1 font-display text-2xl font-black uppercase tracking-tight">{selected.name}</h2>
            <p className="mt-1 text-sm text-slate-300">{selected.note}</p>
          </div>
          <div className="p-6">
            <ol className="space-y-3">
              {selected.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric font-display text-base font-black text-white">{i + 1}</span>
                  <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
                </li>
              ))}
            </ol>
            <CtaPair buyLabel="BUY NOW — SUBSCRIBE" trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" className="mx-auto mt-6 max-w-sm" />
            <p className="mt-4 text-center text-sm text-slate-500">
              Need free help installing?{' '}
              <a href={waLink(`hello stream-iptv-usa.com, I need free help installing IPTV on my ${selected.name}.`)} className="font-bold text-brand-dark">
                Message us on WhatsApp →
              </a>
            </p>
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-3xl font-black uppercase tracking-tight text-navy-deep">Installation — easier than ever</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            ['Free remote installation', 'Send your MAC address or device IP — we set everything up for you in a few minutes.'],
            ['Works on all devices', 'Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.'],
            ['Help on WhatsApp', 'Stuck on a step? Send a message and we help you install it, free.'],
          ].map(([t, d], i) => (
            <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 font-display text-lg font-black text-navy-deep">
                <BoltMark className="h-5 w-5 shrink-0 text-electric" />
                <span className="text-electric">0{i + 1}</span> {t}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
