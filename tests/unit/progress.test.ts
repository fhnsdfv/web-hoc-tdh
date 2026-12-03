import { describe, expect, it } from 'vitest';
import { buildCatalog } from '../../src/lib/content';
import {
  STORAGE_KEY,
  continueLesson,
  courseStats,
  emptyProgress,
  levelStats,
  loadProgress,
  markOpened,
  resumeTarget,
  saveProgress,
  setDone,
} from '../../src/lib/progress';
import { readContent } from '../helpers/read-content';

const catalog = buildCatalog(readContent('tests/fixtures/content'));
const c1 = catalog.courseByCode.get('c1')!;

function memoryStorage(initial?: string) {
  const data = new Map<string, string>(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
}

describe('tính % hoàn thành', () => {
  it('theo khóa và theo cấp', () => {
    const done = new Set(['c1/bai-mot']);
    expect(courseStats(c1, done)).toEqual({ done: 1, total: 4, percent: 25 });
    expect(levelStats(catalog.levels[0].courses, done)).toEqual({ done: 1, total: 4, percent: 25 });
    expect(levelStats(catalog.levels[2].courses, done)).toEqual({ done: 0, total: 0, percent: 0 });
  });
  it('bỏ qua id bài không còn tồn tại', () => {
    expect(courseStats(c1, new Set(['c1/bai-da-xoa'])).done).toBe(0);
  });
});

describe('Học tiếp', () => {
  it('chưa học gì: bài đầu tiên', () => {
    expect(continueLesson(c1, emptyProgress())?.slug).toBe('bai-mot');
  });
  it('bài đang mở mà chưa xong: mở lại bài đó', () => {
    expect(continueLesson(c1, markOpened(emptyProgress(), 'c1', 'bai-hai'))?.slug).toBe('bai-hai');
  });
  it('bài đang mở đã xong: bài kế tiếp, bỏ qua bài chưa viết', () => {
    const p = setDone(markOpened(emptyProgress(), 'c1', 'bai-hai'), 'c1/bai-hai', true);
    expect(continueLesson(c1, p)?.slug).toBe('bai-bon');
  });
  it('hết khóa thì quay về bài chưa xong ở đầu', () => {
    const p = setDone(markOpened(emptyProgress(), 'c1', 'bai-bon'), 'c1/bai-bon', true);
    expect(continueLesson(c1, p)?.slug).toBe('bai-mot');
  });
  it('xong hết bài đã viết: không còn bài', () => {
    let p = emptyProgress();
    for (const id of ['c1/bai-mot', 'c1/bai-hai', 'c1/bai-bon']) p = setDone(p, id, true);
    expect(continueLesson(c1, p)).toBeUndefined();
  });
  it('trang Lộ trình tiếp tục khóa mở gần nhất', () => {
    expect(resumeTarget(catalog, emptyProgress())).toBeUndefined();
    const target = resumeTarget(catalog, markOpened(emptyProgress(), 't1', 'bai-dau'));
    expect([target?.course.code, target?.lesson.slug]).toEqual(['t1', 'bai-dau']);
  });
});

describe('lưu tiến độ', () => {
  it('ghi rồi đọc lại đúng', () => {
    const storage = memoryStorage();
    const p = setDone(markOpened(emptyProgress(), 'c1', 'bai-mot'), 'c1/bai-mot', true);
    saveProgress(storage, p);
    expect(loadProgress(storage)).toEqual(p);
  });
  it('dữ liệu hỏng hoặc không có bộ nhớ: tiến độ rỗng', () => {
    expect(loadProgress(memoryStorage('{hỏng'))).toEqual(emptyProgress());
    expect(loadProgress(memoryStorage('{"done":[1,"c1/bai-mot"],"last":{"code":3}}'))).toEqual({
      done: ['c1/bai-mot'],
      last: undefined,
      lastByCourse: {},
    });
    expect(loadProgress(undefined)).toEqual(emptyProgress());
  });
  it('không đổi gì thì giữ nguyên object', () => {
    const p = markOpened(emptyProgress(), 'c1', 'bai-mot');
    expect(markOpened(p, 'c1', 'bai-mot')).toBe(p);
    expect(setDone(p, 'c1/bai-mot', false)).toBe(p);
  });
  it('bỏ đánh dấu hoàn thành', () => {
    const p = setDone(emptyProgress(), 'c1/bai-mot', true);
    expect(setDone(p, 'c1/bai-mot', false).done).toEqual([]);
  });
});
