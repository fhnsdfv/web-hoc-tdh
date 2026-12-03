import type { Catalog, Course, Lesson } from './content';

/** Tiến độ học, lưu trong localStorage của trình duyệt. */
export interface Progress {
  /** Id các bài đã hoàn thành, dạng `c3/chu-ky-quet-la-gi`. */
  done: string[];
  /** Bài mở gần nhất trên toàn web. */
  last?: { code: string; slug: string };
  /** Bài mở gần nhất của từng khóa: mã khóa → slug bài. */
  lastByCourse: Record<string, string>;
}

export interface Stats {
  done: number;
  total: number;
  percent: number;
}

export const STORAGE_KEY = 'web-hoc-tdh:tien-do:v1';

export const emptyProgress = (): Progress => ({ done: [], lastByCourse: {} });

/** Đọc tiến độ; dữ liệu hỏng hoặc không đọc được thì trả về tiến độ rỗng. */
export function loadProgress(storage?: Pick<Storage, 'getItem'>): Progress {
  try {
    const data: unknown = JSON.parse(storage?.getItem(STORAGE_KEY) ?? 'null');
    if (typeof data !== 'object' || data === null) return emptyProgress();
    const p = data as Partial<Progress>;
    const done = Array.isArray(p.done) ? p.done.filter((id): id is string => typeof id === 'string') : [];
    const lastByCourse: Record<string, string> = {};
    if (typeof p.lastByCourse === 'object' && p.lastByCourse !== null) {
      for (const [code, slug] of Object.entries(p.lastByCourse)) if (typeof slug === 'string') lastByCourse[code] = slug;
    }
    const last =
      typeof p.last?.code === 'string' && typeof p.last.slug === 'string' ? { code: p.last.code, slug: p.last.slug } : undefined;
    return { done, last, lastByCourse };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(storage: Pick<Storage, 'setItem'> | undefined, progress: Progress): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Bộ nhớ đầy hoặc trình duyệt chặn: tiến độ chỉ còn trong phiên này.
  }
}

/** Ghi nhận bài vừa mở. Không đổi gì thì trả về đúng object cũ. */
export function markOpened(p: Progress, code: string, slug: string): Progress {
  if (p.last?.code === code && p.last.slug === slug && p.lastByCourse[code] === slug) return p;
  return { ...p, last: { code, slug }, lastByCourse: { ...p.lastByCourse, [code]: slug } };
}

/** Đánh dấu hoặc bỏ đánh dấu hoàn thành bài. Không đổi gì thì trả về đúng object cũ. */
export function setDone(p: Progress, lessonId: string, done: boolean): Progress {
  if (p.done.includes(lessonId) === done) return p;
  return { ...p, done: done ? [...p.done, lessonId] : p.done.filter((id) => id !== lessonId) };
}

export function lessonStats(lessons: Lesson[], done: ReadonlySet<string>): Stats {
  const count = lessons.filter((l) => done.has(l.id)).length;
  return { done: count, total: lessons.length, percent: lessons.length ? Math.round((count / lessons.length) * 100) : 0 };
}

export const courseStats = (course: Course, done: ReadonlySet<string>): Stats => lessonStats(course.lessons, done);

export const levelStats = (courses: Course[], done: ReadonlySet<string>): Stats =>
  lessonStats(
    courses.flatMap((c) => c.lessons),
    done,
  );

/**
 * Bài để "Học tiếp" trong một khóa, chỉ xét bài đã viết:
 * bài mở gần nhất nếu chưa hoàn thành; nếu không thì bài chưa hoàn thành kế tiếp sau nó (hết khóa thì quay về đầu).
 */
export function continueLesson(course: Course, p: Progress): Lesson | undefined {
  const done = new Set(p.done);
  const open = (l: Lesson) => l.written && !done.has(l.id);
  const lessons = course.lessons;
  const lastIndex = lessons.findIndex((l) => l.slug === p.lastByCourse[course.code]);
  if (lastIndex >= 0 && open(lessons[lastIndex])) return lessons[lastIndex];
  for (let i = 1; i <= lessons.length; i++) {
    const lesson = lessons[(lastIndex + i) % lessons.length];
    if (open(lesson)) return lesson;
  }
  return undefined;
}

/** Bài cho nút "Học tiếp" ở trang Lộ trình: tiếp tục khóa học gần nhất. */
export function resumeTarget(catalog: Catalog, p: Progress): { course: Course; lesson: Lesson } | undefined {
  const course = p.last ? catalog.courseByCode.get(p.last.code) : undefined;
  const lesson = course ? continueLesson(course, p) : undefined;
  return course && lesson ? { course, lesson } : undefined;
}
