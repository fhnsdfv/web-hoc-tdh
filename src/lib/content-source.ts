/**
 * Nạp nội dung lúc build bằng import.meta.glob.
 * `@content` trỏ tới content/ (hoặc tests/fixtures/content khi build với --mode e2e), xem vite.config.ts.
 */
import { buildCatalog, type RawContent } from './content';

/** Đổi khóa của glob thành đường dẫn tính từ thư mục content: `courses/...`. */
function fromContentRoot<T>(files: Record<string, T>): Record<string, T> {
  return Object.fromEntries(Object.entries(files).map(([key, value]) => [key.slice(key.lastIndexOf('/courses/') + 1), value]));
}

const jsonFiles = import.meta.glob<unknown>('@content/*.json', { eager: true, import: 'default' });
const json = (name: string) => Object.entries(jsonFiles).find(([key]) => key.endsWith(`/${name}`))?.[1] ?? [];

const raw: RawContent = {
  sources: json('sources.json'),
  glossary: json('glossary.json'),
  courses: fromContentRoot(import.meta.glob<unknown>('@content/courses/*/*/course.json', { eager: true, import: 'default' })),
  markdown: fromContentRoot({
    ...import.meta.glob<string>('@content/courses/*/*/*/*.md', { eager: true, query: '?raw', import: 'default' }),
    ...import.meta.glob<string>('@content/courses/*/*/tong-ket.md', { eager: true, query: '?raw', import: 'default' }),
  }),
  images: fromContentRoot(import.meta.glob<string>('@content/courses/*/*/images/*', { eager: true, query: '?url', import: 'default' })),
};

export const catalog = buildCatalog(raw);
