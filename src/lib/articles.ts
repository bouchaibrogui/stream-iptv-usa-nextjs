import raw from '@/data/articles.json';

export type Block =
  | { type: 'h'; level: number; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; rows: string[][] };

export type Faq = { q: string; a: string };

export type Article = {
  slug: string;
  title: string;
  keyword: string;
  intent: string;
  market?: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  full: boolean;
  date?: string;
  quick: string | null;
  blocks: Block[];
  faq: Faq[];
  source: string;
};

export const ARTICLES = raw as Article[];
export const FULL_ARTICLES = ARTICLES.filter((a) => a.full);
export const PLANNED_ARTICLES = ARTICLES.filter((a) => !a.full);

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function relatedArticles(slug: string, n = 3): Article[] {
  const cur = getArticle(slug);
  if (!cur) return ARTICLES.slice(0, n);
  const words = new Set(cur.keyword.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2));
  const scored = ARTICLES.filter((a) => a.slug !== slug).map((a) => {
    const hay = `${a.title} ${a.keyword}`.toLowerCase();
    let s = 0;
    words.forEach((w) => { if (hay.includes(w)) s += 1; });
    if (a.full) s += 0.5;
    return { a, s };
  });
  scored.sort((x, y) => y.s - x.s);
  return scored.slice(0, n).map((x) => x.a);
}

export function plannedIntro(a: Article): string {
  return `This guide covers ${a.keyword || a.title.toLowerCase()} — what it is, how it works with Stream IPTV USA and how to get the most out of it. You do not need to wait: start the free 24-hour trial today and test everything on your own TV — 57,000+ channels, 185,000+ movies and 49,000+ series in 4K, with WhatsApp support if you need help.`;
}
