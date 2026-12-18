import { describe, expect, it } from 'vitest';
import { renderMarkdown, slugify } from '../../src/lib/markdown';

describe('renderMarkdown', () => {
  it('gắn id không dấu cho h2, h3 và trả về mục lục', () => {
    const { html, headings } = renderMarkdown('## Lý thuyết\n\n### Chu kỳ quét\n\n## Lý thuyết');
    expect(headings).toEqual([
      { id: 'ly-thuyet', text: 'Lý thuyết', level: 2 },
      { id: 'chu-ky-quet', text: 'Chu kỳ quét', level: 3 },
      { id: 'ly-thuyet-2', text: 'Lý thuyết', level: 2 },
    ]);
    expect(html).toContain('<h3 id="chu-ky-quet">');
  });

  it('đóng khung mục "Mục tiêu bài học" và "Lưu ý theo hãng" tới trước h2 kế tiếp', () => {
    const { html } = renderMarkdown('## Mục tiêu bài học\n\n- A\n\n## Lý thuyết\n\nB\n\n## Lưu ý theo hãng\n\nC');
    expect(html).toMatch(/^<section class="callout callout-goal"><h2 id="muc-tieu-bai-hoc">[\s\S]*A[\s\S]*<\/section><h2 id="ly-thuyet">/);
    expect(html).toMatch(/<section class="callout callout-vendor"><h2 id="luu-y-theo-hang">[\s\S]*C[\s\S]*<\/section>$/);
    expect(html).not.toMatch(/<section[^>]*><h2 id="ly-thuyet">/);
  });

  it('slugify bỏ dấu và ký tự đặc biệt', () => {
    expect(slugify('Đấu cảm biến NPN, PNP vào PLC')).toBe('dau-cam-bien-npn-pnp-vao-plc');
    expect(slugify('???')).toBe('muc');
  });
});
