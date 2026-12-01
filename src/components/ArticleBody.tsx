import type { Block } from '@/lib/articles';
import Link from 'next/link';
import type { ReactNode } from 'react';

/** Render [anchor text](/blog/slug) (or any [text](url)) as a real link. */
function renderRich(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let k = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    const cls =
      'font-semibold text-brand-dark underline underline-offset-2 hover:text-slate-900';
    parts.push(
      href.startsWith('/') ? (
        <Link key={k++} href={href} className={cls}>
          {m[1]}
        </Link>
      ) : (
        <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {m[1]}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="article-body">
      {blocks.map((b, i) => {
        if (b.type === 'h') {
          return b.level === 2 ? (
            <h2 key={i}>{renderRich(b.text)}</h2>
          ) : (
            <h3 key={i}>{renderRich(b.text)}</h3>
          );
        }
        if (b.type === 'list') {
          return (
            <ul key={i}>
              {b.items.map((it, j) => (
                <li key={j}>{renderRich(it)}</li>
              ))}
            </ul>
          );
        }
        if (b.type === 'table') {
          const [head, ...rows] = b.rows;
          return (
            <table key={i}>
              <thead><tr>{head.map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
              <tbody>
                {rows.map((r, j) => (
                  <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)
                )}
              </tbody>
            </table>
          );
        }
        return <p key={i}>{renderRich(b.text)}</p>;
      })}
    </div>
  );
}
