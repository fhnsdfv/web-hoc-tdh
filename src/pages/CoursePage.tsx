import { Fragment } from "react";
import { formatCodes } from "../components/CourseCard";
import { ProgressBar } from "../components/ProgressBar";
import { Icon } from "../components/Icon";
import { SourceList } from "../components/SourceList";
import { StatusBadge, UnverifiedBadge } from "../components/StatusBadge";
import { hasContent } from "../lib/content";
import { catalog } from "../lib/content-source";
import { continueLesson, courseStats, lessonStats } from "../lib/progress";
import { routes, useDocumentTitle } from "../lib/router";
import { LEVELS } from "../lib/schema";
import { useProgress } from "../lib/use-progress";
import { courseIcon } from "../lib/visual";
import { NotFoundPage } from "./NotFoundPage";

export function courseLabel(code: string): string {
  const course = catalog.courseByCode.get(code);
  return course ? `${code.toUpperCase()}. ${course.title}` : code.toUpperCase();
}

/** Link tới khóa; khóa chưa có nội dung thì chỉ hiện tên, không bấm được. */
function CourseLink({ code }: { code: string }) {
  const course = catalog.courseByCode.get(code);
  if (course && hasContent(course))
    return <a href={routes.course(code)}>{courseLabel(code)}</a>;
  return <span className="muted">{courseLabel(code)} (chưa có nội dung)</span>;
}

export function CoursePage({ code }: { code: string }) {
  const { progress, done } = useProgress();
  const course = catalog.courseByCode.get(code);
  useDocumentTitle(course ? courseLabel(code) : undefined);
  if (!course) return <NotFoundPage />;

  const next = continueLesson(course, progress);
  const started =
    course.lessons.some((l) => done.has(l.id)) ||
    progress.lastByCourse[code] !== undefined;
  const level = LEVELS.find((l) => l.level === course.level);

  const stats = courseStats(course, done);
  return (
    <div className="course-page">
      <header className={`course-hero lv-${course.level}`}>
        <div className="course-hero-inner">
          <span className="hero-icon">
            <Icon name={courseIcon(code)} />
          </span>
          <div className="grow">
            <nav className="breadcrumb" aria-label="Vị trí">
              <a href={routes.roadmap()}>Lộ trình</a> › Cấp {course.level}: {level?.title}
            </nav>
            <h1>{courseLabel(code)}</h1>
            <ul className="chips" aria-label="Thông tin khóa">
              <li>{course.lessons.length ? `${course.lessons.length} bài` : 'Chưa có bài'}</li>
              {course.chapters.length > 0 && <li>{course.chapters.length} chương</li>}
              {course.hours ? <li>{course.hours} giờ</li> : null}
              {course.prerequisites.length > 0 && <li>Học trước: {formatCodes(course.prerequisites)}</li>}
              {course.status !== "da-duyet" && (
                <li className="chip-status">
                  <StatusBadge status={course.status} />
                </li>
              )}
            </ul>
          </div>
        </div>
      </header>

      <div className={`course-layout lv-${course.level}`}>
        <aside className="course-side">
          <div className="side-card">
            {course.lessons.length > 0 && <ProgressBar stats={stats} label="Tiến độ khóa" />}
            {next && (
              <a className="button primary block" href={routes.lesson(code, next.slug)}>
                {started ? `Học tiếp: ${next.title}` : 'Bắt đầu'}
              </a>
            )}
            {hasContent(course) && (
              <a className="side-link" href={routes.courseSummary(code)}>
                Tổng kết khóa →
              </a>
            )}
            <hr />
            <p className="small">
              Học trước:{' '}
              {course.prerequisites.length > 0
                ? course.prerequisites.map((p, i) => (
                    <Fragment key={p}>
                      {i > 0 && ', '}
                      <CourseLink code={p} />
                    </Fragment>
                  ))
                : 'không cần học khóa nào trước.'}
            </p>
          </div>
        </aside>

        <div className="course-main">
          <div className="intro-grid">
            <section className="panel">
              <h2>Giới thiệu tổng quát</h2>
              <p>{course.overview}</p>
            </section>
            <section className="panel">
              <h2>Mục tiêu</h2>
              <ul className="checklist">
                {course.objectives.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="panel">
              <h2>Kết quả đạt được</h2>
              <ul className="checklist ok">
                {course.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="toc">
            <h2>Nội dung khóa</h2>
            {course.chapters.length === 0 && <p className="placeholder">Khóa chưa có đề cương.</p>}
            {course.chapters.map((chapter, i) => {
              const chStats = lessonStats(chapter.lessons, done);
              return (
                <div key={chapter.dir} className="chapter">
                  <div className="chapter-head">
                    <span className="chapter-num">{i + 1}</span>
                    <h3 className="grow">{chapter.title}</h3>
                    {chapter.lessons.length > 0 && (
                      <span className="chapter-count">
                        {chStats.done}/{chapter.lessons.length} bài
                      </span>
                    )}
                  </div>
                  {chapter.lessons.length === 0 ? (
                    <p className="muted small chapter-empty">Chương chưa có bài.</p>
                  ) : (
                    <ol>
                      {chapter.lessons.map((lesson) => (
                        <li key={lesson.slug}>
                          {lesson.written ? (
                            <a href={routes.lesson(code, lesson.slug)}>
                              <span className={done.has(lesson.id) ? 'check on' : 'check'} aria-label={done.has(lesson.id) ? 'Đã học' : undefined}>
                                {done.has(lesson.id) ? '✓' : ''}
                              </span>
                              <span className="grow">{lesson.title}</span>
                              {!lesson.verified && <UnverifiedBadge />}
                            </a>
                          ) : (
                            <span className="lesson-row disabled" aria-disabled="true">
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
                    <a className="chapter-foot" href={routes.chapterSummary(code, chapter.dir)}>
                      Tóm tắt chương {i + 1} →
                    </a>
                  )}
                </div>
              );
            })}
          </section>

          <SourceList sources={course.sources} />
        </div>
      </div>
    </div>
  );
}
