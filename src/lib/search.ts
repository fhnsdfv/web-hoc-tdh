import { hasContent, type Catalog } from './content';
import { normalize } from './normalize';
import { routes } from './router';
import { stripComments } from './schema';

export type SearchKind = 'term' | 'course' | 'lesson';

export interface SearchEntry {
  kind: SearchKind;
  title: string;
  subtitle: string;
  /** Từ vựng không có trang riêng nên không có href. */
  href?: string;
  /** Chữ gốc (NFC) để cắt đoạn trích. */
  text: string;
  norm: string;
  normTitle: string;
  /** `norm` bỏ khoảng trắng, để gõ pinyin liền hay tách đều tìm được. */
  compact: string;
}

export interface SearchResult {
  entry: SearchEntry;
  snippet?: string;
}

/** Bỏ cú pháp Markdown, chỉ giữ chữ. */
function plainText(markdown: string): string {
  return stripComments(markdown)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/[*`|~]/g, '');
}

function makeEntry(kind: SearchKind, title: string, subtitle: string, href: string | undefined, text: string): SearchEntry {
  const nfc = text.normalize('NFC');
  const norm = normalize(`${title}\n${nfc}`);
  return { kind, title, subtitle, href, text: nfc, norm, normTitle: normalize(title), compact: norm.replace(/\s+/g, '') };
}

export function buildIndex(catalog: Catalog): SearchEntry[] {
  const entries: SearchEntry[] = [];
  for (const t of catalog.terms.values()) {
    entries.push(makeEntry('term', `${t.vi} – ${t.zh}`, `${t.pinyin} · ${t.en}`, undefined, [t.en, t.pinyin].join('\n')));
  }
  for (const c of catalog.courses) {
    const code = c.code.toUpperCase();
    // Khóa chưa có nội dung vẫn tìm thấy nhưng không có link; bài chưa viết thì không đưa vào.
    entries.push(
      makeEntry('course', `${code}. ${c.title}`, `Cấp ${c.level}`, hasContent(c) ? routes.course(c.code) : undefined, [c.overview, ...c.objectives, ...c.outcomes].join('\n')),
    );
    for (const ch of c.chapters) {
      for (const l of ch.lessons.filter((x) => x.written)) {
        const termText = l.terms.map((t) => `${t.vi} · ${t.en} · ${t.zh} · ${t.pinyin}`);
        entries.push(makeEntry('lesson', l.title, `${code} · ${ch.title}`, routes.lesson(c.code, l.slug), [plainText(l.body), ...termText].join('\n')));
      }
    }
  }
  return entries;
}

/** Đoạn trích quanh chỗ khớp. Chữ đã ở dạng NFC nên vị trí trong chữ chuẩn hóa trùng với chữ gốc. */
function makeSnippet(text: string, tokens: string[], width = 160): string | undefined {
  for (const line of text.split('\n')) {
    const norm = normalize(line);
    const token = tokens.find((t) => norm.includes(t));
    if (!token) continue;
    const start = Math.max(0, norm.indexOf(token) - 50);
    const end = Math.min(line.length, start + width);
    return `${start > 0 ? '…' : ''}${line.slice(start, end).trim()}${end < line.length ? '…' : ''}`;
  }
  return undefined;
}

/** Tìm không phân biệt dấu; mọi từ trong câu tìm đều phải có. Khớp ở tiêu đề được xếp trước. */
export function search(index: SearchEntry[], query: string, limit = 50): SearchResult[] {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  const compact = tokens.join('');
  const hits: (SearchResult & { score: number })[] = [];
  for (const entry of index) {
    if (!tokens.every((t) => entry.norm.includes(t)) && !entry.compact.includes(compact)) continue;
    const inTitle = tokens.every((t) => entry.normTitle.includes(t));
    const snippet = entry.kind === 'term' ? undefined : makeSnippet(entry.text, tokens);
    hits.push({ entry, snippet, score: inTitle ? 1 : 0 });
  }
  return hits
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry, snippet }) => ({ entry, snippet }));
}
