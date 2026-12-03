/**
 * Kiểm tra nội dung trước khi commit.
 * Cách chạy: `npm run validate` (mặc định thư mục content/) hoặc `npm run validate -- <thư mục>`.
 */
import { resolve } from 'node:path';
import { validateContent } from './lib/validate';

const dir = resolve(process.argv[2] ?? 'content');
const { errors, warnings, stats } = validateContent(dir);

for (const w of warnings) console.warn(`⚠ ${w}`);
for (const e of errors) console.error(`✗ ${e}`);

if (errors.length > 0) {
  console.error(`\nCó ${errors.length} lỗi, ${warnings.length} cảnh báo.`);
  process.exit(1);
}

console.log(
  `✓ Nội dung hợp lệ: ${stats.courses} khóa, ${stats.lessons} bài (${stats.written} đã viết), ` +
    `${stats.sources} nguồn, ${stats.terms} từ vựng, ${warnings.length} cảnh báo.`,
);
