import { Fragment } from 'react';
import { courseFacts } from '../components/CourseCard';
import { ProgressBar } from '../components/ProgressBar';
import { SourceList } from '../components/SourceList';
import { StatusBadge, UnverifiedBadge } from '../components/StatusBadge';
import { hasContent } from '../lib/content';
import { catalog } from '../lib/content-source';
import { continueLesson, courseStats } from '../lib/progress';
import { routes, useDocumentTitle } from '../lib/router';
import { LEVELS } from '../lib/schema';
import { useProgress } from '../lib/use-progress';
import { NotFoundPage } from './NotFoundPage';

export function courseLabel(code: string): string {
  const course = catalog.courseByCode.get(code);
  return course ? `${code.toUpperCase()}. ${course.title}` : code.toUpperCase();
}

/** Link tới khóa; khóa chưa có nội dung thì chỉ hiện tên, không bấm được. */
function CourseLink({ code }: { code: string }) {
  const course = catalog.courseByCode.get(code);
  if (course && hasContent(course)) return <a href={routes.course(code)}>{courseLabel(code)}</a>;
  return <span className="muted">{courseLabel(code)} (chưa có nội dung)</span>;
}

export function CoursePage({ code }: { code: string }) {
  const { progress, done } = useProgress();
  const course = catalog.courseByCode.get(code);
  useDocumentTitle(course ? courseLabel(code) : undefined);
  if (!course) return <NotFoundPage />;

  const next = continueLesson(course, progress);
  const started = course.lessons.some((l) => done.has(l.id)) || progress.lastByCourse[code] !== undefined;
  const level = LEVELS.find((l) => l.level === course.level);

  return (
    <>
      <nav className="breadcrumb" aria-label="Vị trí">
        <a href={routes.roadmap()}>Lộ trình</a> › Cấp {course.level}: {level?.title}
      </nav>
      <h1>{courseLabel(code)}</h1>
      <p className="meta">
        <StatusBadge status={course.status} /> {courseFacts(course)}
      </p>
      {course.lessons.length > 0 && <ProgressBar stats={courseStats(course, done)} label="Tiến độ khóa" />}
      {next && (
        <p className="actions">
          <a className="button primary" href={routes.lesson(code, next.slug)}>
            {started ? `Học tiếp: ${next.title}` : 'Bắt đầu'}
          </a>
        </p>
      )}

      <section>
        <h2>Giới thiệu tổng quát</h2>
        <p>{course.overview}</p>
      </section>
      <section>
        <h2>Mục tiêu</h2>
        <ul>
          {course.objectives.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Kết quả đạt được</h2>
        <ul>
          {course.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Học trước</h2>
        {course.prerequisites.length > 0 ? (
          <p>
            {course.prerequisites.map((p, i) => (
              <Fragment key={p}>
                {i > 0 && ', '}
                <CourseLink code={p} />
              </Fragment>
            ))}
          </p>
        ) : (
          <p>Không cần học khóa nào trước.</p>
        )}
      </section>

      <section className="toc">
        <h2>Nội dung khóa</h2>
        {course.chapters.length === 0 && <p className="placeholder">Khóa chưa có đề cương.</p>}
        {course.chapters.map((chapter, i) => (
          <div key={chapter.dir} className="chapter">
            <h3>
              Chương {i + 1}: {chapter.title}
            </h3>
            {chapter.lessons.length === 0 ? (
              <p className="muted small">Chương chưa có bài.</p>
            ) : (
              <ol>
                {chapter.lessons.map((lesson) => (
                  <li key={lesson.slug}>
                    {lesson.written ? (
                      <a href={routes.lesson(code, lesson.slug)}>
                        <span className="check" aria-label={done.has(lesson.id) ? 'Đã học' : undefined}>
                          {done.has(lesson.id) ? '✓' : ''}
                        </span>
                        <span className="grow">{lesson.title}</span>
                        {!lesson.verified && <UnverifiedBadge />}
                      </a>
                    ) : (
                      <span className="row disabled" aria-disabled="true">
                        <span className="check" />
                        <span className="grow">{lesson.title}</span>
                        <span className="small">chưa viết</span>
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            )}
            {chapter.summary && (
              <p className="small">
                <a href={routes.chapterSummary(code, chapter.dir)}>Tóm tắt chương {i + 1}</a>
              </p>
            )}
          </div>
        ))}
        {hasContent(course) && (
          <p>
            <a href={routes.courseSummary(code)}>Tổng kết khóa →</a>
          </p>
        )}
      </section>

      <SourceList sources={course.sources} />
    </>
  );
}
