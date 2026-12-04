import { useEffect } from 'react';
import { Markdown } from '../components/Markdown';
import { ProgressBar } from '../components/ProgressBar';
import { SourceList } from '../components/SourceList';
import { UnverifiedBadge } from '../components/StatusBadge';
import { VocabTable } from '../components/VocabTable';
import { nearestWritten } from '../lib/content';
import { catalog } from '../lib/content-source';
import { courseStats } from '../lib/progress';
import { routes, useDocumentTitle } from '../lib/router';
import { useProgress } from '../lib/use-progress';
import { courseLabel } from './CoursePage';
import { NotFoundPage } from './NotFoundPage';

export function LessonPage({ code, slug }: { code: string; slug: string }) {
  const { done, markOpened, setDone } = useProgress();
  const course = catalog.courseByCode.get(code);
  const lesson = course?.lessons.find((l) => l.slug === slug);
  useDocumentTitle(lesson?.title);
  useEffect(() => {
    if (lesson) markOpened(code, slug);
  }, [code, slug, lesson, markOpened]);
  if (!course || !lesson) return <NotFoundPage />;

  const chapterIndex = course.chapters.findIndex((ch) => ch.dir === lesson.chapterDir);
  const chapter = course.chapters[chapterIndex];
  // Bài trước, bài tiếp: bỏ qua bài chưa viết.
  const prev = nearestWritten(course, lesson, -1);
  const next = nearestWritten(course, lesson, 1);
  const isDone = done.has(lesson.id);
  const lastInChapter = chapter.lessons[chapter.lessons.length - 1] === lesson;

  return (
    <article>
      <nav className="breadcrumb" aria-label="Vị trí">
        <a href={routes.roadmap()}>Lộ trình</a> › <a href={routes.course(code)}>{courseLabel(code)}</a> › Chương {chapterIndex + 1}:{' '}
        {chapter.title}
      </nav>
      <ProgressBar stats={courseStats(course, done)} label="Tiến độ khóa" />
      <h1>{lesson.title}</h1>
      {lesson.written && !lesson.verified && (
        <p>
          <UnverifiedBadge /> <span className="muted small">Bài chưa được duyệt, đọc tham khảo.</span>
        </p>
      )}

      {lesson.written ? <Markdown source={lesson.body} /> : <p className="placeholder">Bài này chưa viết.</p>}
      <VocabTable terms={lesson.terms} />
      <SourceList sources={lesson.sources} />

      <p className="actions">
        <button
          type="button"
          className={isDone ? 'button done' : 'button primary'}
          disabled={!lesson.written}
          aria-pressed={isDone}
          onClick={() => setDone(lesson.id, !isDone)}
        >
          {isDone ? '✓ Đã hoàn thành' : 'Hoàn thành bài'}
        </button>
        {lastInChapter && chapter.summary && (
          <a className="button" href={routes.chapterSummary(code, chapter.dir)}>
            Tóm tắt chương
          </a>
        )}
      </p>

      <nav className="pager" aria-label="Chuyển bài">
        {prev ? (
          <a className="button" href={routes.lesson(code, prev.slug)} rel="prev">
            ← Bài trước
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="button" href={routes.lesson(code, next.slug)} rel="next">
            Bài tiếp →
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
