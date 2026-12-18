import { Marked } from 'marked';
import { normalize } from './normalize';

const marked = new Marked({ gfm: true });

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

export function slugify(text: string): string {
  return normalize(text).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'muc';
}

/** Đổi Markdown sang HTML, gắn id cho h2, h3 và trả về danh sách mục để dựng "Trong bài này". */
export function renderMarkdown(source: string): { html: string; headings: Heading[] } {
  const raw = marked.parse(source, { async: false });
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  const html = raw.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, lv: string, inner: string) => {
    const text = decode(inner.replace(/<[^>]+>/g, '')).trim();
    const base = slugify(text);
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    const id = n ? `${base}-${n + 1}` : base;
    headings.push({ id, text, level: Number(lv) as 2 | 3 });
    return `<h${lv} id="${id}">${inner}</h${lv}>`;
  });
  return { html: wrapCallouts(html), headings };
}

/** Mục h2 được đóng khung nổi bật: id của mục → class của khung. */
const CALLOUTS: Record<string, string> = {
  'muc-tieu-bai-hoc': 'callout callout-goal',
  'luu-y-theo-hang': 'callout callout-vendor',
};

/** Bọc mỗi mục h2 trong CALLOUTS (từ h2 đến trước h2 kế tiếp) vào một khung. */
export function wrapCallouts(html: string): string {
  const parts = html.split(/(?=<h2 id=")/);
  return parts
    .map((part) => {
      const id = /^<h2 id="([^"]+)"/.exec(part)?.[1];
      const cls = id && CALLOUTS[id];
      return cls ? `<section class="${cls}">${part}</section>` : part;
    })
    .join('');
}
