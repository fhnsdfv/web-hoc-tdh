import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { validateContent } from '../../scripts/lib/validate';

const FIXTURE = 'tests/fixtures/content';
const LESSON = 'courses/1-co-ban/c1-khoa-mau/01-mo-dau/01-bai-mot.md';
let temp: string | undefined;

/** Copy khóa mẫu ra thư mục tạm, sửa một file rồi kiểm tra. */
function validateWith(file: string, text: string) {
  temp = mkdtempSync(join(tmpdir(), 'web-hoc-tdh-'));
  cpSync(FIXTURE, temp, { recursive: true });
  writeFileSync(join(temp, file), text);
  return validateContent(temp, temp);
}

afterEach(() => {
  if (temp) rmSync(temp, { recursive: true, force: true });
  temp = undefined;
});

describe('validateContent', () => {
  it('nội dung thật và khóa mẫu đều hợp lệ', () => {
    expect(validateContent('content').errors).toEqual([]);
    const fixture = validateContent(FIXTURE);
    expect(fixture.errors).toEqual([]);
    expect(fixture.stats).toEqual({ sources: 5, terms: 3, courses: 3, lessons: 5, written: 4 });
  });

  it('bài đã viết cần ít nhất 2 nguồn', () => {
    const { errors } = validateWith(LESSON, '---\ntitle: Bài một\nsources: [nguon-sach]\nverified: false\n---\n\nNội dung.\n');
    expect(errors).toEqual([`${LESSON}: bài đã viết cần ít nhất 2 nguồn (đang có 1)`]);
  });

  it('bài chưa viết không được verified: true', () => {
    const { errors } = validateWith(LESSON, '---\ntitle: Bài một\nverified: true\n---\n');
    expect(errors).toEqual([`${LESSON}: bài chưa viết không thể để verified: true`]);
  });

  it('id nguồn, id từ vựng và ảnh phải tồn tại', () => {
    const text = '---\ntitle: Bài một\nsources: [nguon-sach, khong-co]\nterms: [khong-co]\nverified: false\n---\n\n![x](../images/mat.svg)\n';
    const { errors } = validateWith(LESSON, text);
    expect(errors).toEqual([
      `${LESSON}: sources: không có "khong-co" trong sources.json`,
      `${LESSON}: terms: không có "khong-co" trong glossary.json`,
      `${LESSON}: bài đã viết cần ít nhất 2 nguồn (đang có 1)`,
      `${LESSON}: không tìm thấy ảnh "../images/mat.svg"`,
    ]);
  });

  it('pinyin phải dùng dấu thanh', () => {
    const glossary = [{ id: 'plc', vi: 'PLC', en: 'PLC', zh: '可编程逻辑控制器', pinyin: 'ke3bian1cheng2' }];
    const { errors } = validateWith('glossary.json', JSON.stringify(glossary));
    expect(errors).toContain('glossary.json: từ "plc": pinyin phải viết bằng dấu thanh (kòngzhìqì), không dùng số');
  });
});
