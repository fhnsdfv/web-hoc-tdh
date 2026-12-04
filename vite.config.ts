import react from '@vitejs/plugin-react';
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { defineConfig } from 'vitest/config';

/** File web một file ở gốc repo: tải repo về, nhấp đúp là mở được, không cần cài gì. */
export const SINGLE_FILE = 'web-hoc-tdh.html';

/** Sau khi build xong, chép dist-file/index.html ra gốc repo. */
function copyToRepoRoot(): Plugin {
  return {
    name: 'copy-to-repo-root',
    apply: 'build',
    closeBundle() {
      copyFileSync(fileURLToPath(new URL('./dist-file/index.html', import.meta.url)), fileURLToPath(new URL(`./${SINGLE_FILE}`, import.meta.url)));
    },
  };
}

// --mode e2e: build bằng khóa mẫu trong tests/fixtures/content ra dist-e2e để chạy test Playwright.
// --mode file: gộp JS, CSS, ảnh vào một file HTML duy nhất (SINGLE_FILE), mở trực tiếp bằng trình duyệt (file://).
export default defineConfig(({ mode }) => {
  const e2e = mode === 'e2e';
  const file = mode === 'file';
  return {
    // Đường dẫn tương đối: bản build chạy được ở bất kỳ thư mục nào (artifact, host tĩnh).
    base: './',
    plugins: [react(), ...(file ? [viteSingleFile({ removeViteModuleLoader: true }), copyToRepoRoot()] : [])],
    resolve: {
      alias: {
        '@content': fileURLToPath(new URL(e2e ? './tests/fixtures/content' : './content', import.meta.url)),
      },
    },
    build: { outDir: e2e ? 'dist-e2e' : file ? 'dist-file' : 'dist' },
    test: { include: ['tests/unit/**/*.test.ts'] },
  };
});
