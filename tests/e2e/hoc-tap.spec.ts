import { expect, test, type Page } from '@playwright/test';

// Chạy trên bản build dùng khóa mẫu (tests/fixtures/content), khổ điện thoại.
const shot = (page: Page, name: string) => page.screenshot({ path: `test-results/anh-chup/${name}.png`, fullPage: true });
const lessonTitle = (page: Page) => page.getByRole('heading', { level: 1 });

test('học bài, lưu tiến độ và học tiếp', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1, name: /Lộ trình\s*Tự động hóa/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Cấp 1: Cơ bản' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Học tiếp/ })).toHaveCount(0);
  // Khóa chưa có bài: hiện nhưng không bấm vào được (ở hàng khóa lẫn sơ đồ lộ trình).
  const level1 = page.getByRole('region', { name: 'Cấp 1: Cơ bản' });
  await expect(level1.getByText('Khóa mẫu chưa làm')).toBeVisible();
  await expect(page.getByRole('link', { name: /Khóa mẫu chưa làm/ })).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Sơ đồ lộ trình' }).getByRole('link', { name: /Khóa mẫu cơ bản/ })).toBeVisible();
  await shot(page, '1-lo-trinh');

  await level1.getByRole('link', { name: /Khóa mẫu cơ bản/ }).click();
  for (const heading of ['Giới thiệu tổng quát', 'Mục tiêu', 'Kết quả đạt được', 'Nội dung khóa', 'Nguồn tham khảo']) {
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
  }
  // Bài chưa viết: hiện tên, không phải link.
  await expect(page.getByText('Bài ba')).toBeVisible();
  await expect(page.getByRole('link', { name: /Bài ba/ })).toHaveCount(0);
  await shot(page, '2-khoa-hoc');

  await page.getByRole('link', { name: 'Bắt đầu' }).click();
  await expect(lessonTitle(page)).toHaveText('Bài một');
  await expect(page.getByRole('cell', { name: '定时器' })).toBeVisible();
  await expect(page.locator('.prose img')).toHaveJSProperty('complete', true);
  await shot(page, '3-bai-hoc');

  await page.getByRole('link', { name: 'Bài tiếp →' }).click();
  await expect(lessonTitle(page)).toHaveText('Bài hai');
  await expect(page.getByText('Chưa kiểm')).toBeVisible();
  await page.getByRole('button', { name: 'Hoàn thành bài' }).click();
  await expect(page.getByRole('button', { name: '✓ Đã hoàn thành' })).toBeVisible();
  await expect(page.getByText('1/4 bài · 25%')).toBeVisible();
  // "Bài tiếp" bỏ qua bài ba (chưa viết).
  await expect(page.getByRole('link', { name: 'Bài tiếp →' })).toHaveAttribute('href', '#/khoa/c1/bai/bai-bon');

  // Tải lại trang: tiến độ vẫn còn.
  await page.reload();
  await expect(page.getByRole('button', { name: '✓ Đã hoàn thành' })).toBeVisible();

  // "Học tiếp" bỏ qua bài ba (chưa viết), mở bài bốn.
  await page.goto('./#/');
  await expect(page.getByText('1/4 bài · 25%').first()).toBeVisible();
  await page.getByRole('link', { name: /Học tiếp/ }).click();
  await expect(lessonTitle(page)).toHaveText('Bài bốn');
  await page.getByRole('link', { name: 'Tổng kết khóa →' }).click();
  await expect(page.getByRole('heading', { name: 'Từ vựng của cả khóa' })).toBeVisible();
});

test('bài chưa viết không bấm hoàn thành được', async ({ page }) => {
  await page.goto('./#/khoa/c1/bai/bai-ba');
  await expect(page.getByText('Bài này chưa viết.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Hoàn thành bài' })).toBeDisabled();
});

test('khóa chưa làm và đường dẫn sai', async ({ page }) => {
  await page.goto('./#/khoa/c2');
  await expect(page.getByText('Khóa chưa có đề cương.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'C1. Khóa mẫu cơ bản' })).toBeVisible();
  await page.goto('./#/khoa/c9');
  await expect(page.getByRole('heading', { name: 'Không tìm thấy trang' })).toBeVisible();
});

test('tìm kiếm không dấu, Hán tự, pinyin', async ({ page }) => {
  await page.goto('./#/tim-kiem');
  const box = page.getByRole('searchbox', { name: 'Từ khóa tìm kiếm' });

  await box.fill('dieu khien');
  await expect(page.getByRole('link', { name: 'Bài một' })).toBeVisible();
  await expect(page.getByText(/bộ điều khiển đọc tín hiệu/)).toBeVisible();
  await shot(page, '4-tim-kiem');

  await box.fill('定时器');
  await expect(page.getByText('dìngshíqì · Timer')).toBeVisible();

  await box.fill('dingshiqi');
  await expect(page.getByText('dìngshíqì · Timer')).toBeVisible();
  await expect(page).toHaveURL(/#\/tim-kiem\?q=dingshiqi$/);

  await page.reload();
  await expect(box).toHaveValue('dingshiqi');
});

test('nút thanh bên: ấn hiện, ấn lần nữa thì ẩn', async ({ page }) => {
  await page.goto('./');
  const tree = page.getByRole('navigation', { name: 'Khóa học và bài học' });
  const toggle = page.getByRole('button', { name: 'Khóa học' });
  await expect(tree).toHaveCount(0);
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(tree.getByText('Khóa mẫu cơ bản')).toBeVisible();
  await toggle.click();
  await expect(tree).toHaveCount(0);

  await page.goto('./#/khoa/c1/bai/bai-mot');
  const list = page.getByRole('navigation', { name: 'Bài trong khóa' });
  await expect(list).toHaveCount(0);
  await page.getByRole('button', { name: 'Bài học' }).click();
  await expect(list.getByRole('link', { name: 'Bài hai' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(list).toHaveCount(0);
});
