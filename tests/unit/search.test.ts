import { describe, expect, it } from 'vitest';
import { buildCatalog } from '../../src/lib/content';
import { buildIndex, search } from '../../src/lib/search';
import { readContent } from '../helpers/read-content';

const index = buildIndex(buildCatalog(readContent('tests/fixtures/content')));
const titles = (q: string) => search(index, q).map((r) => r.entry.title);

describe('tìm kiếm', () => {
  it('gõ không dấu vẫn tìm được, có đoạn trích giữ dấu', () => {
    const results = search(index, 'dieu khien');
    expect(results.map((r) => r.entry.title)).toContain('Bài một');
    expect(results.find((r) => r.entry.title === 'Bài một')?.snippet).toContain('bộ điều khiển');
  });
  it('tìm bằng Hán tự: ra từ vựng và các bài có từ đó', () => {
    const results = search(index, '定时器');
    expect(results.some((r) => r.entry.kind === 'term')).toBe(true);
    expect(results.filter((r) => r.entry.kind === 'lesson').map((r) => r.entry.title)).toEqual(['Bài một', 'Bài đầu']);
  });
  it('tìm bằng pinyin không dấu, viết liền hoặc tách', () => {
    for (const q of ['dingshiqi', 'ding shi qi', 'dìngshíqì']) {
      expect(search(index, q).some((r) => r.entry.kind === 'term' && r.entry.subtitle.startsWith('dìngshíqì'))).toBe(true);
    }
  });
  it('khớp tiêu đề xếp trước', () => {
    expect(titles('bai hai')[0]).toBe('Bài hai');
  });
  it('mọi từ phải có mặt; câu tìm rỗng không trả kết quả', () => {
    expect(titles('bai mot khong-co-tu-nay')).toEqual([]);
    expect(search(index, '   ')).toEqual([]);
  });
});
