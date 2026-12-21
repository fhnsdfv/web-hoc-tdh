import { expect, test } from '@playwright/test';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Bản một file ở gốc repo (npm run build:file), mở thẳng bằng file:// như khi anh nhấp đúp. Dùng nội dung thật.
const file = resolve('web-hoc-tdh.html');
const url = pathToFileURL(file).href;

test.skip(!existsSync(file), 'Chưa build bản một file: npm run build:file');

test('mở file trực tiếp: học bài, ảnh hiện, tiến độ còn sau khi tải lại', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  await expect(page.getByRole('heading', { level: 1, name: /Lộ trình\s*Tự động hóa/ })).toBeVisible();

  // Khóa chưa có nội dung hiện mờ và không phải link (không phụ thuộc khóa nào còn trống).
  await expect(page.locator('a.card.disabled')).toHaveCount(0);

  await page.getByRole('region', { name: 'Cấp 3: Nâng cao' }).getByRole('link', { name: /PLC nâng cao/ }).click();
  await page.getByRole('link', { name: 'Bắt đầu' }).click();
  await expect(page.locator('.prose img').first()).toHaveJSProperty('complete', true);
  expect(await page.locator('.prose img').first().evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  await page.getByRole('button', { name: 'Hoàn thành bài' }).click();
  await page.reload();
  await expect(page.getByRole('button', { name: '✓ Đã hoàn thành' })).toBeVisible();
  expect(errors).toEqual([]);
});
