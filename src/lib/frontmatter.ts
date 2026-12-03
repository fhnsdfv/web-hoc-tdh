import { parse } from 'yaml';

export type Frontmatter = Record<string, unknown>;

export type FrontmatterResult =
  | { ok: true; data: Frontmatter; body: string }
  | { ok: false; error: string };

const PATTERN = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/;

/** Tách frontmatter YAML (khối giữa hai dòng ---) khỏi phần nội dung Markdown. Dùng chung cho app và script. */
export function splitFrontmatter(text: string): FrontmatterResult {
  const match = PATTERN.exec(text.replace(/^\uFEFF/, ''));
  if (!match) return { ok: false, error: 'thiếu frontmatter (khối --- ở đầu file)' };

  let data: unknown;
  try {
    data = parse(match[1]);
  } catch (e) {
    return { ok: false, error: `frontmatter lỗi – ${(e as Error).message}` };
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return { ok: false, error: 'frontmatter phải là các cặp "khóa: giá trị"' };
  }
  return { ok: true, data: data as Frontmatter, body: match[2] };
}
