import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// --mode e2e: build bằng khóa mẫu trong tests/fixtures/content ra dist-e2e để chạy test Playwright.
export default defineConfig(({ mode }) => {
  const e2e = mode === 'e2e';
  return {
    // Đường dẫn tương đối: bản build chạy được ở bất kỳ thư mục nào (artifact, host tĩnh).
    base: './',
    plugins: [react()],
    resolve: {
      alias: {
        '@content': fileURLToPath(new URL(e2e ? './tests/fixtures/content' : './content', import.meta.url)),
      },
    },
    build: { outDir: e2e ? 'dist-e2e' : 'dist' },
    test: { include: ['tests/unit/**/*.test.ts'] },
  };
});
