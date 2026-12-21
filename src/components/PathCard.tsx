import { hasContent, type Course } from '../lib/content';
import type { LearningPath } from '../lib/learning-paths';
import { courseStats, lessonStats } from '../lib/progress';
import { routes } from '../lib/router';
import { Icon } from './Icon';

/** Thẻ con đường học: các khóa theo thứ tự, khóa học xong có dấu ✓. */
export function PathCard({ path, courses, done }: { path: LearningPath; courses: Course[]; done: ReadonlySet<string> }) {
  const lessons = courses.flatMap((c) => c.lessons);
  const stats = lessonStats(lessons, done);
  const hours = courses.reduce((s, c) => s + (c.hours ?? 0), 0);
  const level = Math.max(...courses.map((c) => c.level));
  return (
    <div className={`path-card lv-${level}`}>
      <div className="path-head">
        <span className="path-icon">
          <Icon name={path.icon} />
        </span>
        <span>
          <h3>{path.title}</h3>
          <span className="meta">
            {courses.length} khóa · {lessons.length} bài{hours ? ` · ${hours} giờ` : ''}
          </span>
        </span>
      </div>
      <p className="path-desc">{path.desc}</p>
      <ol className="path-steps">
        {courses.map((c, i) => {
          const s = courseStats(c, done);
          const finished = s.total > 0 && s.done === s.total;
          const inner = (
            <>
              <span className={finished ? 'step-num done' : s.done > 0 ? 'step-num started' : 'step-num'} aria-label={finished ? 'Đã học xong' : undefined}>
                {finished ? '✓' : i + 1}
              </span>
              <span className={`step-code lv-${c.level}`}>{c.code.toUpperCase()}</span>
              <span className="grow">{c.title}</span>
            </>
          );
          return (
            <li key={c.code}>
              {hasContent(c) ? <a href={routes.course(c.code)}>{inner}</a> : <span className="disabled">{inner}</span>}
            </li>
          );
        })}
      </ol>
      <div className="progress-row">
        <div className="progress" role="progressbar" aria-label={`Tiến độ ${path.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={stats.percent}>
          <div className="progress-fill" style={{ width: `${stats.percent}%` }} />
        </div>
        <span className="progress-text">
          {stats.done}/{stats.total} bài · {stats.percent}%
        </span>
      </div>
    </div>
  );
}
