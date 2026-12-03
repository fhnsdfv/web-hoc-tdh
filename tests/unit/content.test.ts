import { describe, expect, it } from 'vitest';
import { buildCatalog, rewriteImages } from '../../src/lib/content';
import { readContent } from '../helpers/read-content';

const catalog = buildCatalog(readContent('tests/fixtures/content'));
const c1 = catalog.courseByCode.get('c1')!;

describe('buildCatalog', () => {
  it('chia khóa theo 3 cấp, xếp theo mã', () => {
    expect(catalog.levels.map((l) => l.courses.map((c) => c.code))).toEqual([['c1', 'c2'], ['t1'], []]);
  });

  it('xếp chương và bài theo số thứ tự, id bài là mã khóa/slug', () => {
    expect(c1.chapters.map((ch) => ch.dir)).toEqual(['01-mo-dau', '02-phan-tiep']);
    expect(c1.lessons.map((l) => l.id)).toEqual(['c1/bai-mot', 'c1/bai-hai', 'c1/bai-ba', 'c1/bai-bon']);
    expect(c1.lessons.map((l) => l.index)).toEqual([0, 1, 2, 3]);
  });

  it('nhận ra bài chưa viết và trạng thái duyệt', () => {
    expect(c1.lessons.map((l) => [l.slug, l.written, l.verified])).toEqual([
      ['bai-mot', true, true],
      ['bai-hai', true, false],
      ['bai-ba', false, false],
      ['bai-bon', true, false],
    ]);
  });

  it('gắn nguồn và từ vựng; từ vựng của khóa không lặp', () => {
    expect(c1.lessons[0].sources.map((s) => s.id)).toEqual(['nguon-sach', 'nguon-manual']);
    expect(c1.lessons[0].terms.map((t) => t.zh)).toEqual(['可编程逻辑控制器', '定时器']);
    expect(c1.terms.map((t) => t.id)).toEqual(['plc', 'timer', 'counter']);
    expect(c1.sources).toHaveLength(5);
  });

  it('đổi đường dẫn ảnh thành URL thật', () => {
    expect(c1.lessons[0].body).toContain('](/assets/hinh-mau.svg)');
  });

  it('đọc tóm tắt chương và tổng kết khóa', () => {
    expect(c1.chapters[0].summary).toContain('Tóm tắt mẫu');
    expect(c1.chapters[1].summary).toBeUndefined();
    expect(catalog.courseByCode.get('t1')!.summary).toContain('Tổng kết mẫu');
  });

  it('khóa chưa làm không có chương', () => {
    const c2 = catalog.courseByCode.get('c2')!;
    expect(c2.chapters).toEqual([]);
    expect(c2.lessons).toEqual([]);
  });
});

describe('rewriteImages', () => {
  it('giữ nguyên đường dẫn không có trong danh sách ảnh', () => {
    expect(rewriteImages('![a](../images/khong-co.svg)', 'courses/1/c1/01-a/01-b.md', {})).toBe('![a](../images/khong-co.svg)');
  });
  it('đổi cả thẻ img', () => {
    const images = { 'courses/1/c1/images/x.svg': '/assets/x.svg' };
    expect(rewriteImages('<img src="../images/x.svg">', 'courses/1/c1/01-a/01-b.md', images)).toBe('<img src="/assets/x.svg">');
  });
});
