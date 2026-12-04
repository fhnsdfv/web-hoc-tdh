import { Markdown } from '../components/Markdown';
import { SourceList } from '../components/SourceList';
import { VocabTable } from '../components/VocabTable';
import { catalog } from '../lib/content-source';
import { routes, useDocumentTitle } from '../lib/router';
import { courseLabel } from './CoursePage';
import { NotFoundPage } from './NotFoundPage';

/** Tóm tắt cuối chương (tom-tat.md). */
export function ChapterSummaryPage({ code, chapter: dir }: { code: string; chapter: string }) {
  const course = catalog.courseByCode.get(code);
  const index = course ? course.chapters.findIndex((ch) => ch.dir === dir) : -1;
  const chapter = course?.chapters[index];
  useDocumentTitle(chapter && `Tóm tắt: ${chapter.title}`);
  if (!course || !chapter) return <NotFoundPage />;

  // Bài đầu tiên đã viết của các chương sau; chưa có thì sang tổng kết khóa.
  const nextLesson = course.chapters
    .slice(index + 1)
    .flatMap((ch) => ch.lessons)
    .find((l) => l.written);
  return (
    <article>
      <nav className="breadcrumb" aria-label="Vị trí">
        <a href={routes.roadmap()}>Lộ trình</a> › <a href={routes.course(code)}>{courseLabel(code)}</a>
      </nav>
      <h1>
        Tóm tắt chương {index + 1}: {chapter.title}
      </h1>
      {chapter.summary ? <Markdown source={chapter.summary} /> : <p className="placeholder">Chương này chưa có tóm tắt.</p>}
      <nav className="pager" aria-label="Chuyển trang">
        <a className="button" href={routes.course(code)}>
          ← Về khóa học
        </a>
        {nextLesson ? (
          <a className="button" href={routes.lesson(code, nextLesson.slug)}>
            Chương tiếp →
          </a>
        ) : (
          <a className="button" href={routes.courseSummary(code)}>
            Tổng kết khóa →
          </a>
        )}
      </nav>
    </article>
  );
}

/** Tổng kết khóa: tong-ket.md, nhắc lại kết quả đạt được, từ vựng và nguồn của cả khóa. */
export function CourseSummaryPage({ code }: { code: string }) {
  const course = catalog.courseByCode.get(code);
  useDocumentTitle(course && `Tổng kết: ${course.title}`);
  if (!course) return <NotFoundPage />;

  return (
    <article>
      <nav className="breadcrumb" aria-label="Vị trí">
        <a href={routes.roadmap()}>Lộ trình</a> › <a href={routes.course(code)}>{courseLabel(code)}</a>
      </nav>
      <h1>Tổng kết khóa {courseLabel(code)}</h1>
      {course.summary && <Markdown source={course.summary} />}
      <section>
        <h2>Kết quả đạt được</h2>
        <ul>
          {course.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <VocabTable terms={course.terms} title="Từ vựng của cả khóa" />
      <SourceList sources={course.sources} />
      <p>
        <a className="button" href={routes.course(code)}>
          ← Về khóa học
        </a>
      </p>
    </article>
  );
}
