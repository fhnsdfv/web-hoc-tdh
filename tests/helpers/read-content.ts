import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import type { RawContent } from '../../src/lib/content';

/** Đọc thư mục nội dung từ đĩa thành RawContent, giống dữ liệu app nhận từ import.meta.glob. */
export function readContent(contentDir: string): RawContent {
  const json = (file: string): unknown => JSON.parse(readFileSync(join(contentDir, file), 'utf8'));
  const raw: RawContent = { sources: json('sources.json'), glossary: json('glossary.json'), courses: {}, markdown: {}, images: {} };

  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(path);
        continue;
      }
      const rel = relative(contentDir, path).split(sep).join('/');
      const depth = rel.split('/').length; // courses/<cấp>/<khóa>/... 
      if (entry.name === 'course.json') raw.courses[rel] = json(rel);
      else if (rel.includes('/images/')) raw.images[rel] = `/assets/${entry.name}`;
      else if (depth === 5 && entry.name.endsWith('.md')) raw.markdown[rel] = readFileSync(path, 'utf8');
      else if (depth === 4 && entry.name === 'tong-ket.md') raw.markdown[rel] = readFileSync(path, 'utf8');
    }
  };
  walk(join(contentDir, 'courses'));
  return raw;
}
