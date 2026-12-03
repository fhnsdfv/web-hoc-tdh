/** Kiểu dữ liệu và quy tắc nội dung, dùng chung cho app và script kiểm tra. */

export const SOURCE_TYPES = ['sach', 'bai-giang', 'khoa-hoc', 'manual', 'tieu-chuan', 'bai-viet'] as const;
export type SourceType = (typeof SOURCE_TYPES)[number];

export const LANGS = ['vi', 'en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

export const COURSE_STATUSES = ['chua-lam', 'de-cuong', 'dang-viet', 'cho-duyet', 'da-duyet'] as const;
export type CourseStatus = (typeof COURSE_STATUSES)[number];

export const LEVELS = [
  { level: 1, dir: '1-co-ban', prefix: 'c', title: 'Cơ bản' },
  { level: 2, dir: '2-trung-cap', prefix: 't', title: 'Trung cấp' },
  { level: 3, dir: '3-nang-cao', prefix: 'n', title: 'Nâng cao' },
] as const;
export type Level = (typeof LEVELS)[number]['level'];

export interface Source {
  id: string;
  title: string;
  type: SourceType;
  author?: string;
  url?: string;
  lang?: Lang;
  license?: string;
  note?: string;
}

export interface Term {
  id: string;
  vi: string;
  en: string;
  zh: string;
  pinyin: string;
}

export interface ChapterRef {
  dir: string;
  title: string;
}

/** Nội dung file course.json. `hours`, `sources`, `chapters` bắt buộc từ trạng thái `de-cuong`. */
export interface CourseMeta {
  code: string;
  title: string;
  level: Level;
  status: CourseStatus;
  overview: string;
  objectives: string[];
  outcomes: string[];
  prerequisites: string[];
  hours?: number;
  sources?: string[];
  chapters?: ChapterRef[];
}

/** Frontmatter của một bài học. */
export interface LessonMeta {
  title: string;
  verified: boolean;
  sources?: string[];
  terms?: string[];
}

export const MIN_LESSON_SOURCES = 2;
export const MIN_COURSE_SOURCES = 5;
export const MIN_COURSE_SOURCE_TYPES = 3;

/** Chữ thường không dấu, nối bằng gạch ngang. */
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** Thư mục chương hoặc file bài (bỏ đuôi .md): `01-chu-ky-quet`. */
export const NUMBERED_NAME = /^(\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)$/;
/** Thư mục khóa: `c3-plc-co-ban` → chữ cấp `c`, số `3`. */
export const COURSE_DIR_NAME = /^([ctn])([1-9]\d*)-([a-z0-9]+(?:-[a-z0-9]+)*)$/;
/** File ảnh trong `images/` của khóa. */
export const IMAGE_FILE = /^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:svg|png|jpe?g|webp)$/;

/** Bỏ chú thích HTML; phần còn lại rỗng nghĩa là bài chưa viết. */
export function stripComments(markdown: string): string {
  return markdown.replace(/<!--[\s\S]*?-->/g, '');
}

export const STATUS_LABELS: Record<CourseStatus, string> = {
  'chua-lam': 'Chưa làm',
  'de-cuong': 'Đề cương',
  'dang-viet': 'Đang viết',
  'cho-duyet': 'Chờ duyệt',
  'da-duyet': 'Đã duyệt',
};

export const SOURCE_TYPE_LABELS: Record<SourceType, string> = {
  sach: 'Sách',
  'bai-giang': 'Bài giảng',
  'khoa-hoc': 'Khóa học',
  manual: 'Tài liệu hãng',
  'tieu-chuan': 'Tiêu chuẩn',
  'bai-viet': 'Bài viết',
};
