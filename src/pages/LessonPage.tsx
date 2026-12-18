import { useEffect, useMemo } from "react";
import { CourseNav, MobileToc, OnThisPage } from "../components/LessonNav";
import { ProgressBar } from "../components/ProgressBar";
import { SourceList } from "../components/SourceList";
import { UnverifiedBadge } from "../components/StatusBadge";
import { VocabTable } from "../components/VocabTable";
import { nearestWritten } from "../lib/content";
import { catalog } from "../lib/content-source";
import { renderMarkdown } from "../lib/markdown";
import { courseStats } from "../lib/progress";
import { routes, useDocumentTitle } from "../lib/router";
import { SidePanel, useSidebar } from "../lib/sidebar";
import { useProgress } from "../lib/use-progress";
import { courseLabel } from "./CoursePage";
import { NotFoundPage } from "./NotFoundPage";

export function LessonPage({ code, slug }: { code: string; slug: string }) {
  const { done, markOpened, setDone } = useProgress();
  const { open } = useSidebar();
  const course = catalog.courseByCode.get(code);
  const lesson = course?.lessons.find((l) => l.slug === slug);
  useDocumentTitle(lesson?.title);
  useEffect(() => {
    if (lesson) markOpened(code, slug);
  }, [code, slug, lesson, markOpened]);
  const doc = useMemo(() => renderMarkdown(lesson?.body ?? ""), [lesson]);
  if (!course || !lesson) return <NotFoundPage />;
  const here = routes.lesson(code, slug);

  const chapterIndex = course.chapters.findIndex(
    (ch) => ch.dir === lesson.chapterDir,
  );
  const chapter = course.chapters[chapterIndex];
  // Bài trước, bài tiếp: bỏ qua bài chưa viết.
  const prev = nearestWritten(course, lesson, -1);
  const next = nearestWritten(course, lesson, 1);
  const isDone = done.has(lesson.id);
  const lastInChapter = chapter.lessons[chapter.lessons.length - 1] === lesson;

  return (
    <div className={open ? "lesson-layout open" : "lesson-layout"}>
      <SidePanel className="lesson-left" id="lesson-list">
        <CourseNav course={course} current={lesson} done={done} />
      </SidePanel>
      <article className="lesson-main">
        <nav className="breadcrumb" aria-label="Vị trí">
          <a href={routes.roadmap()}>Lộ trình</a> ›{" "}
          <a href={routes.course(code)}>{courseLabel(code)}</a> › Chương{" "}
          {chapterIndex + 1}: {chapter.title}
        </nav>
        <ProgressBar stats={courseStats(course, done)} label="Tiến độ khóa" />
        <h1>{lesson.title}</h1>
        {lesson.written && !lesson.verified && (
          <p className="unverified-note">
            <UnverifiedBadge />{" "}
            <span className="muted small">
              Bài chưa được duyệt, đọc tham khảo.
            </span>
          </p>
        )}

        <MobileToc headings={doc.headings} href={here} />
        {lesson.written ? (
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: doc.html }}
          />
        ) : (
          <p className="placeholder">Bài này chưa viết.</p>
        )}
        <VocabTable terms={lesson.terms} />
        <SourceList sources={lesson.sources} />

        {lastInChapter && chapter.summary && (
          <p>
            <a
              className="button"
              href={routes.chapterSummary(code, chapter.dir)}
            >
              Tóm tắt chương
            </a>
          </p>
        )}

        {/* Một thanh duy nhất: cuối bài trên máy tính, dính đáy màn hình trên điện thoại. */}
        <nav className="lesson-bar" aria-label="Chuyển bài">
          {prev ? (
            <a className="pager-link" href={routes.lesson(code, prev.slug)} rel="prev">
              <span className="pager-label">← Bài trước</span>
              <span className="pager-title">{prev.title}</span>
            </a>
          ) : (
            <span className="pager-link empty" />
          )}
          <button
            type="button"
            className={isDone ? "button done" : "button success"}
            disabled={!lesson.written}
            aria-pressed={isDone}
            onClick={() => setDone(lesson.id, !isDone)}
          >
            {isDone ? "✓ Đã hoàn thành" : "Hoàn thành bài"}
          </button>
          {next ? (
            <a className="pager-link next" href={routes.lesson(code, next.slug)} rel="next">
              <span className="pager-label">Bài tiếp →</span>
              <span className="pager-title">{next.title}</span>
            </a>
          ) : (
            <a className="pager-link next" href={routes.courseSummary(code)}>
              <span className="pager-label">Tổng kết khóa →</span>
            </a>
          )}
        </nav>
      </article>
      <aside className="lesson-right">
        <OnThisPage headings={doc.headings} href={here} />
      </aside>
    </div>
  );
}
