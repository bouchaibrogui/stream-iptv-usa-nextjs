'use client';

import { useMemo, useState } from 'react';
import ArticleCard from '@/components/ArticleCard';
import type { Article } from '@/lib/articles';

export default function BlogIndex({ articles }: { articles: Article[] }) {
  const [q, setQ] = useState('');
  const [onlyFull, setOnlyFull] = useState(false);
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return articles.filter((a) => {
      if (onlyFull && !a.full) return false;
      if (!needle) return true;
      return `${a.title} ${a.keyword}`.toLowerCase().includes(needle);
    });
  }, [q, onlyFull, articles]);
  return (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search guides — try “Firestick”, “buffering”…"
          className="w-full rounded-xl border-2 border-navy/15 bg-white px-5 py-3 text-slate-900 placeholder:text-slate-500 focus:border-electric focus:outline-none"
          aria-label="Search articles"
        />
        <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-slate-600">
          <input type="checkbox" checked={onlyFull} onChange={(e) => setOnlyFull(e.target.checked)} />
          Full guides only
        </label>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        {filtered.length} article{filtered.length === 1 ? '' : 's'} — {articles.filter((a) => a.full).length} written in full.
      </p>
      <div className="mt-6 space-y-4">
        {filtered.map((a) => <ArticleCard key={a.slug} article={a} />)}
      </div>
      {filtered.length === 0 && <p className="py-10 text-center text-slate-500">No articles match your search yet — try another keyword.</p>}
    </>
  );
}
