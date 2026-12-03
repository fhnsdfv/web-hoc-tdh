import { CourseCard } from '../components/CourseCard';
import { ProgressBar } from '../components/ProgressBar';
import { catalog } from '../lib/content-source';
import { levelStats, resumeTarget } from '../lib/progress';
import { routes, useDocumentTitle } from '../lib/router';
import { useProgress } from '../lib/use-progress';

export function RoadmapPage() {
  useDocumentTitle();
  const { progress, done } = useProgress();
  const resume = resumeTarget(catalog, progress);

  return (
    <>
      <h1>Lộ trình học</h1>
      <p className="lead">
        {catalog.courses.length} khóa chia 3 cấp, từ cơ bản đến nâng cao. Thứ tự chỉ là gợi ý: học khóa nào trước cũng được.
      </p>
      {resume && (
        <p className="actions">
          <a className="button primary" href={routes.lesson(resume.course.code, resume.lesson.slug)}>
            Học tiếp: {resume.lesson.title} ({resume.course.code.toUpperCase()})
          </a>
        </p>
      )}
      {catalog.levels.map((level) => {
        const stats = levelStats(level.courses, done);
        return (
          <section key={level.level} className="level">
            <h2>
              Cấp {level.level}: {level.title}
            </h2>
            {stats.total > 0 && <ProgressBar stats={stats} label={`Tiến độ cấp ${level.level}`} />}
            {level.courses.length > 0 ? (
              <div className="grid">
                {level.courses.map((course) => (
                  <CourseCard key={course.code} course={course} done={done} />
                ))}
              </div>
            ) : (
              <p className="muted">Chưa có khóa.</p>
            )}
          </section>
        );
      })}
    </>
  );
}
