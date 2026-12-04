import { hasContent, type Course } from '../lib/content';
import { courseStats } from '../lib/progress';
import { routes } from '../lib/router';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';

export const formatCodes = (codes: string[]) => codes.map((c) => c.toUpperCase()).join(', ');

export function courseFacts(course: Course): string {
  const facts = [course.lessons.length ? `${course.lessons.length} bài` : 'Chưa có bài'];
  if (course.hours) facts.push(`${course.hours} giờ`);
  if (course.prerequisites.length) facts.push(`Học trước: ${formatCodes(course.prerequisites)}`);
  return facts.join(' · ');
}

export function CourseCard({ course, done }: { course: Course; done: ReadonlySet<string> }) {
  const stats = courseStats(course, done);
  const head = (
    <div className="card-head">
      <span className="code">{course.code.toUpperCase()}</span>
      <StatusBadge status={course.status} />
    </div>
  );
  // Khóa chưa có bài nào viết xong: hiện mờ, không bấm vào được.
  if (!hasContent(course)) {
    return (
      <div className="card disabled" aria-disabled="true">
        {head}
        <h3>{course.title}</h3>
        <p className="meta">Chưa có nội dung</p>
      </div>
    );
  }
  return (
    <a className="card" href={routes.course(course.code)}>
      {head}
      <h3>{course.title}</h3>
      <p className="meta">{courseFacts(course)}</p>
      {stats.total > 0 && <ProgressBar stats={stats} label={`Tiến độ ${course.code.toUpperCase()}`} />}
    </a>
  );
}
