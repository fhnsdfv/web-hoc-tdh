import { splitFrontmatter } from './frontmatter';
import {
  LEVELS,
  NUMBERED_NAME,
  stripComments,
  type CourseMeta,
  type Level,
  type LessonMeta,
  type Source,
  type Term,
} from './schema';

/**
 * Nội dung thô, khóa là đường dẫn tính từ thư mục content
 * (ví dụ `courses/1-co-ban/c3-plc-co-ban/course.json`).
 */
export interface RawContent {
  sources: unknown;
  glossary: unknown;
  /** course.json đã parse. */
  courses: Record<string, unknown>;
  /** File Markdown của bài, tom-tat.md, tong-ket.md. */
  markdown: Record<string, string>;
  /** Ảnh trong images/ → URL dùng được trên web. */
  images: Record<string, string>;
}

export interface Lesson {
  /** Khóa lưu tiến độ: `c3/chu-ky-quet-la-gi`. */
  id: string;
  slug: string;
  title: string;
  verified: boolean;
  /** Bài chỉ có frontmatter thì chưa viết. */
  written: boolean;
  /** Markdown đã đổi đường dẫn ảnh. */
  body: string;
  sources: Source[];
  terms: Term[];
  courseCode: string;
  chapterDir: string;
  /** Thứ tự trong khóa, tính từ 0. */
  index: number;
}

export interface Chapter {
  dir: string;
  title: string;
  lessons: Lesson[];
  /** Nội dung tom-tat.md. */
  summary?: string;
}

export interface Course extends Omit<CourseMeta, 'sources' | 'chapters'> {
  dir: string;
  sources: Source[];
  chapters: Chapter[];
  lessons: Lesson[];
  /** Từ vựng của cả khóa, gộp từ các bài, không lặp. */
  terms: Term[];
  /** Nội dung tong-ket.md. */
  summary?: string;
}

export interface LevelGroup {
  level: Level;
  title: string;
  courses: Course[];
}

export interface Catalog {
  levels: LevelGroup[];
  courses: Course[];
  courseByCode: Map<string, Course>;
  sources: Map<string, Source>;
  terms: Map<string, Term>;
}

/** Ghép đường dẫn tương đối vào thư mục gốc, xử lý `..` và `.`. */
function joinPath(base: string, rel: string): string {
  const parts = base.split('/');
  for (const seg of rel.split('/')) {
    if (seg === '..') parts.pop();
    else if (seg !== '.' && seg !== '') parts.push(seg);
  }
  return parts.join('/');
}

/** Đổi đường dẫn ảnh tương đối trong Markdown thành URL thật của ảnh. */
export function rewriteImages(markdown: string, file: string, images: Record<string, string>): string {
  const base = file.slice(0, file.lastIndexOf('/'));
  const url = (src: string) => images[joinPath(base, src)] ?? src;
  return markdown
    .replace(/(!\[[^\]]*\]\(\s*<?)([^)\s>]+)/g, (_, pre: string, src: string) => pre + url(src))
    .replace(/(<img\b[^>]*\bsrc\s*=\s*["'])([^"']+)/gi, (_, pre: string, src: string) => pre + url(src));
}

function pick<T>(ids: unknown, map: Map<string, T>): T[] {
  return (Array.isArray(ids) ? ids : []).flatMap((id) => map.get(id) ?? []);
}

/** Dựng danh mục khóa học từ nội dung thô. Nội dung được coi là đã qua `npm run validate`. */
export function buildCatalog(raw: RawContent): Catalog {
  const sources = new Map((raw.sources as Source[]).map((s) => [s.id, s]));
  const terms = new Map((raw.glossary as Term[]).map((t) => [t.id, t]));
  const markdownFiles = Object.keys(raw.markdown).sort();

  const optionalMarkdown = (file: string) => {
    const text = raw.markdown[file];
    return text !== undefined && stripComments(text).trim() !== '' ? rewriteImages(text, file, raw.images) : undefined;
  };

  const courses = Object.entries(raw.courses).map(([path, data]): Course => {
    const meta = data as CourseMeta;
    const dir = path.slice(0, path.lastIndexOf('/'));
    const lessons: Lesson[] = [];

    const chapters = (meta.chapters ?? []).map((ref): Chapter => {
      const prefix = `${dir}/${ref.dir}/`;
      const chapterLessons = markdownFiles.flatMap((file): Lesson[] => {
        const match = file.startsWith(prefix) ? NUMBERED_NAME.exec(file.slice(prefix.length).replace(/\.md$/, '')) : null;
        if (!match) return [];
        const fm = splitFrontmatter(raw.markdown[file]);
        const lessonMeta = (fm.ok ? fm.data : {}) as Partial<LessonMeta>;
        const body = fm.ok ? fm.body : '';
        const written = stripComments(body).trim() !== '';
        const slug = match[2];
        const lesson: Lesson = {
          id: `${meta.code}/${slug}`,
          slug,
          title: typeof lessonMeta.title === 'string' ? lessonMeta.title : slug,
          verified: lessonMeta.verified === true,
          written,
          body: written ? rewriteImages(body, file, raw.images) : '',
          sources: pick(lessonMeta.sources, sources),
          terms: pick(lessonMeta.terms, terms),
          courseCode: meta.code,
          chapterDir: ref.dir,
          index: lessons.length,
        };
        lessons.push(lesson);
        return [lesson];
      });
      return { dir: ref.dir, title: ref.title, lessons: chapterLessons, summary: optionalMarkdown(`${prefix}tom-tat.md`) };
    });

    const courseTerms = new Map(lessons.flatMap((l) => l.terms).map((t) => [t.id, t]));
    return {
      ...meta,
      prerequisites: meta.prerequisites ?? [],
      dir,
      sources: pick(meta.sources, sources),
      chapters,
      lessons,
      terms: [...courseTerms.values()],
      summary: optionalMarkdown(`${dir}/tong-ket.md`),
    };
  });

  courses.sort((a, b) => a.level - b.level || Number(a.code.slice(1)) - Number(b.code.slice(1)));

  return {
    levels: LEVELS.map((l) => ({ level: l.level, title: l.title, courses: courses.filter((c) => c.level === l.level) })),
    courses,
    courseByCode: new Map(courses.map((c) => [c.code, c])),
    sources,
    terms,
  };
}

/** Khóa có ít nhất một bài đã viết thì mới mở được từ lộ trình, mục "Học trước" và tìm kiếm. */
export const hasContent = (course: Course): boolean => course.lessons.some((l) => l.written);

/** Bài đã viết gần nhất trước (`step = -1`) hoặc sau (`step = 1`) bài đang xem; bỏ qua bài chưa viết. */
export function nearestWritten(course: Course, lesson: Lesson, step: 1 | -1): Lesson | undefined {
  for (let i = lesson.index + step; i >= 0 && i < course.lessons.length; i += step) {
    if (course.lessons[i].written) return course.lessons[i];
  }
  return undefined;
}
