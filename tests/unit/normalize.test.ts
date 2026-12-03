import { describe, expect, it } from 'vitest';
import { normalize } from '../../src/lib/normalize';

describe('normalize', () => {
  it('bỏ dấu tiếng Việt, đổi đ thành d', () => {
    expect(normalize('Điều khiển ĐÓNG ngắt')).toBe('dieu khien dong ngat');
  });
  it('bỏ dấu thanh pinyin', () => {
    expect(normalize('kěbiānchéng luójí lǜ')).toBe('kebiancheng luoji lu');
  });
  it('giữ nguyên Hán tự', () => {
    expect(normalize('定时器')).toBe('定时器');
  });
});
