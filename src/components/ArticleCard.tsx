import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition hover:border-electric/60 sm:gap-5 sm:p-4">
      <Link href={`/blog/${article.slug}`} className="block w-32 shrink-0 overflow-hidden rounded-xl sm:w-44" aria-label={article.title}>
        <Image src={article.image} alt={article.title} width={352} height={198} loading="lazy" className="h-full w-full object-cover" />
      </Link>
      <div className="min-w-0 py-1">
        <p className="text-xs font-black uppercase tracking-wider text-brand-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-1 font-display text-base font-black leading-snug text-navy-deep sm:text-lg">
          <Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-2 inline-block text-sm font-bold text-brand-dark">
          Read the guide →
        </Link>
      </div>
    </article>
  );
}
