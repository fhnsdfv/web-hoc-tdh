import { existsSync, readdirSync, readFileSync, type Dirent } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { splitFrontmatter } from '../../src/lib/frontmatter';
import {
  COURSE_DIR_NAME,
  COURSE_STATUSES,
  IMAGE_FILE,
  LANGS,
  LEVELS,
  MIN_COURSE_SOURCE_TYPES,
  MIN_COURSE_SOURCES,
  MIN_LESSON_SOURCES,
  NUMBERED_NAME,
  SLUG,
  SOURCE_TYPES,
  stripComments,
} from '../../src/lib/schema';

export interface ValidationStats {
  sources: number;
  terms: number;
  courses: number;
  lessons: number;
  written: number;
}

export interface ValidationReport {
  errors: string[];
  warnings: string[];
  stats: ValidationStats;
}

type Obj = Record<string, unknown>;

const SOURCE_KEYS = ['id', 'title', 'type', 'author', 'url', 'lang', 'license', 'note'];
const TERM_KEYS = ['id', 'vi', 'en', 'zh', 'pinyin'];
const COURSE_KEYS = ['code', 'title', 'level', 'status', 'overview', 'objectives', 'outcomes', 'prerequisites', 'hours', 'sources', 'chapters'];
const LESSON_KEYS = ['title', 'verified', 'sources', 'terms'];

const HAN = /\p{Script=Han}/u;
const PINYIN = /^[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ' -]+$/iu;
const TONE_MARK = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/iu;
const IMG_MARKDOWN = /!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+["'][^"']*["'])?\s*\)/g;
const IMG_HTML = /<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isTextList = (v: unknown): v is string[] => Array.isArray(v) && v.length > 0 && v.every(isText);
const oneOf = (list: readonly unknown[], v: unknown): boolean => list.includes(v);

/** Liệt kê thư mục theo tên, bỏ file ẩn (.DS_Store, .gitkeep…). */
function list(dir: string): Dirent[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.'))
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
}

interface LessonState {
  written: boolean;
  verified: boolean;
}

/** Kiểm tra toàn bộ thư mục nội dung: nguồn, từ vựng, khóa, chương, bài. */
export function validateContent(dir: string, displayRoot = process.cwd()): ValidationReport {
  const contentDir = resolve(dir);
  const errors: string[] = [];
  const warnings: string[] = [];
  const stats: ValidationStats = { sources: 0, terms: 0, courses: 0, lessons: 0, written: 0 };

  const show = (p: string) => {
    const rel = relative(displayRoot, p);
    return rel.startsWith('..') ? p : rel.split(sep).join('/') || '.';
  };
  const err = (p: string, msg: string) => void errors.push(`${show(p)}: ${msg}`);
  const warn = (p: string, msg: string) => void warnings.push(`${show(p)}: ${msg}`);

  function readJson(file: string): unknown {
    if (!existsSync(file)) return err(file, 'không tìm thấy file');
    try {
      return JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
    } catch (e) {
      return err(file, `JSON lỗi – ${(e as Error).message}`);
    }
  }

  function unknownKeys(file: string, label: string, data: Obj, allowed: string[]) {
    for (const k of Object.keys(data)) if (!allowed.includes(k)) err(file, `${label}có khóa lạ "${k}"`);
  }

  /** Kiểm tra một danh sách id; trả về các id hợp lệ, không lặp. */
  function idList(file: string, key: string, value: unknown, known: Map<string, unknown> | Set<string>, registry: string): string[] {
    if (value === undefined) return [];
    if (!Array.isArray(value) || !value.every((v) => typeof v === 'string')) {
      err(file, `${key} phải là danh sách id`);
      return [];
    }
    const seen = new Set<string>();
    for (const id of value) {
      if (seen.has(id)) err(file, `${key}: "${id}" bị lặp`);
      else if (!known.has(id)) err(file, `${key}: không có "${id}" trong ${registry}`);
      seen.add(id);
    }
    return [...seen].filter((id) => known.has(id));
  }

  // ---------- Nguồn ----------
  const sources = new Map<string, string>(); // id → type
  const sourcesFile = join(contentDir, 'sources.json');
  const sourceData = readJson(sourcesFile);
  if (sourceData !== undefined && !Array.isArray(sourceData)) err(sourcesFile, 'phải là một mảng các nguồn');
  if (Array.isArray(sourceData)) {
    sourceData.forEach((s: unknown, i) => {
      if (!isObj(s)) return err(sourcesFile, `nguồn #${i + 1} phải là object`);
      const label = typeof s.id === 'string' ? `nguồn "${s.id}": ` : `nguồn #${i + 1}: `;
      unknownKeys(sourcesFile, label, s, SOURCE_KEYS);
      if (typeof s.id !== 'string' || !SLUG.test(s.id)) err(sourcesFile, `${label}id phải là chữ thường không dấu, nối bằng gạch ngang`);
      else if (sources.has(s.id)) err(sourcesFile, `${label}id bị trùng`);
      if (!isText(s.title)) err(sourcesFile, `${label}thiếu title`);
      if (!oneOf(SOURCE_TYPES, s.type)) err(sourcesFile, `${label}type phải là một trong: ${SOURCE_TYPES.join(', ')}`);
      if (s.url !== undefined && !(typeof s.url === 'string' && /^https?:\/\/\S+$/.test(s.url))) {
        err(sourcesFile, `${label}url phải bắt đầu bằng http:// hoặc https://`);
      }
      if (s.lang !== undefined && !oneOf(LANGS, s.lang)) err(sourcesFile, `${label}lang phải là một trong: ${LANGS.join(', ')}`);
      for (const k of ['author', 'license', 'note']) {
        if (s[k] !== undefined && !isText(s[k])) err(sourcesFile, `${label}${k} phải là chuỗi`);
      }
      if (typeof s.id === 'string' && SLUG.test(s.id) && !sources.has(s.id)) sources.set(s.id, String(s.type));
    });
  }
  stats.sources = sources.size;

  // ---------- Từ vựng ----------
  const terms = new Set<string>();
  const glossaryFile = join(contentDir, 'glossary.json');
  const glossaryData = readJson(glossaryFile);
  if (glossaryData !== undefined && !Array.isArray(glossaryData)) err(glossaryFile, 'phải là một mảng các từ');
  if (Array.isArray(glossaryData)) {
    glossaryData.forEach((t: unknown, i) => {
      if (!isObj(t)) return err(glossaryFile, `từ #${i + 1} phải là object`);
      const label = typeof t.id === 'string' ? `từ "${t.id}": ` : `từ #${i + 1}: `;
      unknownKeys(glossaryFile, label, t, TERM_KEYS);
      if (typeof t.id !== 'string' || !SLUG.test(t.id)) err(glossaryFile, `${label}id phải là chữ thường không dấu, nối bằng gạch ngang`);
      else if (terms.has(t.id)) err(glossaryFile, `${label}id bị trùng`);
      if (!isText(t.vi)) err(glossaryFile, `${label}thiếu vi`);
      if (!isText(t.en)) err(glossaryFile, `${label}thiếu en`);
      if (!isText(t.zh) || !HAN.test(t.zh)) err(glossaryFile, `${label}zh phải có Hán tự`);
      const pinyin = typeof t.pinyin === 'string' ? t.pinyin.normalize('NFC') : '';
      if (!PINYIN.test(pinyin) || !TONE_MARK.test(pinyin)) {
        err(glossaryFile, `${label}pinyin phải viết bằng dấu thanh (kòngzhìqì), không dùng số`);
      }
      if (typeof t.id === 'string' && SLUG.test(t.id)) terms.add(t.id);
    });
  }
  stats.terms = terms.size;

  // ---------- Ảnh trong Markdown ----------
  function checkImages(file: string, body: string, courseDir: string) {
    const imagesDir = join(courseDir, 'images');
    for (const re of [IMG_MARKDOWN, IMG_HTML]) {
      for (const m of body.matchAll(re)) {
        const src = m[1];
        const target = resolve(dirname(file), src);
        if (/^[a-z][a-z0-9+.-]*:|^\/|^#/i.test(src) || dirname(target) !== imagesDir) {
          err(file, `ảnh "${src}" phải là file trong images/ của khóa, ghi bằng đường dẫn tương đối`);
        } else if (!existsSync(target)) {
          err(file, `không tìm thấy ảnh "${src}"`);
        }
      }
    }
  }

  // ---------- Bài ----------
  function checkLesson(file: string, courseDir: string): LessonState {
    stats.lessons++;
    const fm = splitFrontmatter(readFileSync(file, 'utf8'));
    if (!fm.ok) {
      err(file, fm.error);
      return { written: false, verified: false };
    }
    const { data, body } = fm;
    unknownKeys(file, 'frontmatter ', data, LESSON_KEYS);
    if (!isText(data.title)) err(file, 'frontmatter thiếu title');
    if (typeof data.verified !== 'boolean') err(file, 'frontmatter cần verified: true hoặc false');
    const lessonSources = idList(file, 'sources', data.sources, sources, 'sources.json');
    idList(file, 'terms', data.terms, terms, 'glossary.json');

    const written = stripComments(body).trim() !== '';
    const verified = data.verified === true;
    if (written) {
      stats.written++;
      if (lessonSources.length < MIN_LESSON_SOURCES) {
        err(file, `bài đã viết cần ít nhất ${MIN_LESSON_SOURCES} nguồn (đang có ${lessonSources.length})`);
      }
      checkImages(file, body, courseDir);
    } else if (verified) {
      err(file, 'bài chưa viết không thể để verified: true');
    }
    return { written, verified };
  }

  // ---------- Chương ----------
  function checkChapter(dir: string, courseDir: string, slugs: Map<string, string>, lessons: LessonState[]): boolean {
    const numbers = new Set<string>();
    let hasSummary = false;
    let count = 0;
    for (const e of list(dir)) {
      const p = join(dir, e.name);
      if (e.isFile() && e.name === 'tom-tat.md') {
        hasSummary = true;
        checkImages(p, readFileSync(p, 'utf8'), courseDir);
        continue;
      }
      const m = e.isFile() && e.name.endsWith('.md') ? NUMBERED_NAME.exec(e.name.slice(0, -3)) : null;
      if (!m) {
        err(p, 'chương chỉ chứa tom-tat.md và file bài dạng NN-slug.md (ví dụ 01-chu-ky-quet-la-gi.md)');
        continue;
      }
      if (numbers.has(m[1])) err(p, `số thứ tự ${m[1]} bị trùng trong chương`);
      numbers.add(m[1]);
      const other = slugs.get(m[2]);
      if (other) err(p, `slug "${m[2]}" trùng với ${show(other)} (slug bài không được trùng trong một khóa)`);
      else slugs.set(m[2], p);
      count++;
      lessons.push(checkLesson(p, courseDir));
    }
    if (count === 0) warn(dir, 'chương chưa có bài');
    return hasSummary;
  }

  // ---------- Khóa ----------
  const courseCodes = new Map<string, string>(); // mã → thư mục
  const prereqChecks: { file: string; code: string; prereqs: string[] }[] = [];

  function checkCourse(dir: string, code: string, level: number) {
    stats.courses++;
    const file = join(dir, 'course.json');
    const raw = readJson(file);
    if (raw !== undefined && !isObj(raw)) err(file, 'phải là object');
    const c: Obj = isObj(raw) ? raw : {};
    const status = oneOf(COURSE_STATUSES, c.status) ? (c.status as string) : undefined;
    const started = status !== undefined && status !== 'chua-lam';
    const final = status === 'cho-duyet' || status === 'da-duyet';

    let chapters: { dir: string; title: string }[] = [];
    if (isObj(raw)) {
      unknownKeys(file, '', c, COURSE_KEYS);
      if (c.code !== code) err(file, `code phải là "${code}" (khớp tên thư mục)`);
      if (!isText(c.title)) err(file, 'thiếu title');
      if (c.level !== level) err(file, `level phải là ${level} (khớp thư mục cấp)`);
      if (!status) err(file, `status phải là một trong: ${COURSE_STATUSES.join(', ')}`);
      if (!isText(c.overview)) err(file, 'thiếu overview (Giới thiệu tổng quát)');
      if (!isTextList(c.objectives)) err(file, 'objectives (Mục tiêu) phải là danh sách không rỗng');
      if (!isTextList(c.outcomes)) err(file, 'outcomes (Kết quả đạt được) phải là danh sách không rỗng');

      if (!Array.isArray(c.prerequisites) || !c.prerequisites.every((p) => typeof p === 'string')) {
        err(file, 'prerequisites phải là danh sách mã khóa (để [] nếu không cần)');
      } else {
        prereqChecks.push({ file, code, prereqs: c.prerequisites });
      }

      if (c.hours !== undefined && !(typeof c.hours === 'number' && c.hours > 0)) err(file, 'hours phải là số giờ lớn hơn 0');
      if (started && c.hours === undefined) err(file, `trạng thái ${status} cần hours`);

      const courseSources = idList(file, 'sources', c.sources, sources, 'sources.json');
      if (started) {
        const types = new Set(courseSources.map((id) => sources.get(id)));
        if (courseSources.length < MIN_COURSE_SOURCES || types.size < MIN_COURSE_SOURCE_TYPES) {
          err(
            file,
            `trạng thái ${status} cần ít nhất ${MIN_COURSE_SOURCES} nguồn thuộc ${MIN_COURSE_SOURCE_TYPES} loại ` +
              `(đang có ${courseSources.length} nguồn, ${types.size} loại)`,
          );
        }
      }

      if (c.chapters !== undefined) {
        if (!Array.isArray(c.chapters)) err(file, 'chapters phải là danh sách');
        else {
          let last = '';
          c.chapters.forEach((ch: unknown, i) => {
            const ok = isObj(ch) && typeof ch.dir === 'string' && NUMBERED_NAME.test(ch.dir) && isText(ch.title);
            if (!ok) return err(file, `chapters #${i + 1} cần dir dạng NN-slug và title`);
            const chDir = ch.dir as string;
            if (chDir.slice(0, 2) <= last) err(file, `chapters: "${chDir}" phải có số thứ tự lớn hơn chương trước`);
            last = chDir.slice(0, 2);
            chapters.push({ dir: chDir, title: ch.title as string });
          });
        }
      }
      if (status === 'chua-lam' && chapters.length > 0) err(file, 'trạng thái chua-lam chưa có chương; có đề cương thì đổi status thành de-cuong');
      if (started && chapters.length === 0) err(file, `trạng thái ${status} cần ít nhất 1 chương`);
    }

    if (started && !existsSync(join(dir, 'coverage.md'))) err(dir, `trạng thái ${status} cần coverage.md (ma trận phủ nội dung)`);

    const declared = new Set(chapters.map((ch) => ch.dir));
    const slugs = new Map<string, string>();
    const lessons: LessonState[] = [];
    let hasTongKet = false;
    for (const e of list(dir)) {
      const p = join(dir, e.name);
      if (e.isFile() && (e.name === 'course.json' || e.name === 'coverage.md')) continue;
      if (e.isFile() && e.name === 'tong-ket.md') {
        hasTongKet = true;
        checkImages(p, readFileSync(p, 'utf8'), dir);
      } else if (e.isDirectory() && e.name === 'images') {
        for (const img of list(p)) {
          if (!img.isFile() || !IMAGE_FILE.test(img.name)) {
            err(join(p, img.name), 'images/ chỉ chứa file svg, png, jpg, webp; tên chữ thường không dấu, nối bằng gạch ngang');
          }
        }
      } else if (e.isDirectory() && NUMBERED_NAME.test(e.name)) {
        if (!declared.has(e.name)) err(p, 'thư mục chương chưa khai báo trong chapters của course.json');
        const hasSummary = checkChapter(p, dir, slugs, lessons);
        if (final && !hasSummary) err(p, `trạng thái ${status} cần tom-tat.md cho chương`);
      } else {
        err(p, 'thư mục khóa chỉ chứa course.json, coverage.md, tong-ket.md, images/ và thư mục chương NN-slug');
      }
    }
    for (const ch of chapters) if (!existsSync(join(dir, ch.dir))) err(file, `chapters có "${ch.dir}" nhưng không có thư mục này`);

    const unwritten = lessons.filter((l) => !l.written).length;
    if (final) {
      if (lessons.length === 0 || unwritten > 0) err(dir, `trạng thái ${status} cần mọi bài đã viết (còn ${unwritten}/${lessons.length} bài chưa viết)`);
      if (!hasTongKet) err(dir, `trạng thái ${status} cần tong-ket.md`);
    } else if (started && unwritten > 0) {
      warn(dir, `${unwritten}/${lessons.length} bài chưa viết`);
    }
    const unverified = lessons.filter((l) => !l.verified).length;
    if (status === 'da-duyet' && unverified > 0) err(dir, `trạng thái da-duyet nhưng còn ${unverified} bài verified: false`);
  }

  const coursesDir = join(contentDir, 'courses');
  if (!existsSync(coursesDir)) {
    err(coursesDir, 'không tìm thấy thư mục');
  } else {
    for (const e of list(coursesDir)) {
      const p = join(coursesDir, e.name);
      if (e.isFile() && e.name === 'README.md') continue;
      const level = LEVELS.find((l) => l.dir === e.name);
      if (!e.isDirectory() || !level) {
        err(p, `courses/ chỉ chứa README.md và thư mục cấp: ${LEVELS.map((l) => l.dir).join(', ')}`);
        continue;
      }
      for (const c of list(p)) {
        const cp = join(p, c.name);
        if (c.isFile() && c.name === 'README.md') continue;
        const m = COURSE_DIR_NAME.exec(c.name);
        if (!c.isDirectory() || !m) {
          err(cp, 'thư mục khóa phải đặt tên dạng <mã>-<slug>, ví dụ c3-plc-co-ban');
          continue;
        }
        if (m[1] !== level.prefix) {
          err(cp, `khóa ở ${level.dir} phải có mã bắt đầu bằng "${level.prefix}"`);
          continue;
        }
        const code = m[1] + m[2];
        const other = courseCodes.get(code);
        if (other) {
          err(cp, `mã khóa "${code}" trùng với ${show(other)}`);
          continue;
        }
        courseCodes.set(code, cp);
        checkCourse(cp, code, level.level);
      }
    }
  }

  for (const { file, code, prereqs } of prereqChecks) {
    for (const p of prereqs) {
      if (p === code) err(file, 'prerequisites không được chứa chính khóa này');
      else if (!courseCodes.has(p)) err(file, `prerequisites: không có khóa "${p}"`);
    }
  }

  return { errors, warnings, stats };
}
