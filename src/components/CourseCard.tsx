import { hasContent, type Course } from '../lib/content';
import { courseStats } from '../lib/progress';
import { routes } from '../lib/router';
import { LEVELS } from '../lib/schema';
import { courseIcon } from '../lib/visual';
import { CourseArt } from './Art';
import { ProgressBar } from './ProgressBar';
import { StatusBadge } from './StatusBadge';

export const formatCodes = (codes: string[]) => codes.map((c) => c.toUpperCase()).join(', ');

export function courseFacts(course: Course): string {
  const facts = [course.lessons.length ? `${course.lessons.length} bài` : 'Chưa có bài'];
  if (course.hours) facts.push(`${course.hours} giờ`);
  if (course.prerequisites.length) facts.push(`Học trước: ${formatCodes(course.prerequisites)}`);
  return facts.join(' · ');
}

/** Thẻ khóa trên trang chủ: banner minh họa theo chủ đề, mã khóa, tên, số bài, tiến độ. */
export function CourseCard({ course, done }: { course: Course; done: ReadonlySet<string> }) {
  const stats = courseStats(course, done);
  const levelTitle = LEVELS.find((l) => l.level === course.level)?.title;
  const banner = (
    <span className="card-banner">
      <CourseArt name={courseIcon(course.code)} />
    </span>
  );
  const eyebrow = (
    <span className="eyebrow">
      {course.code.toUpperCase()} · {levelTitle}
      {/* Chờ duyệt, Đã duyệt là trạng thái chung của mọi khóa đã viết: không lặp lại trên từng thẻ. */}
      {course.status !== 'cho-duyet' && course.status !== 'da-duyet' && <StatusBadge status={course.status} />}
    </span>
  );
  // Khóa chưa có bài nào viết xong: hiện mờ, không bấm vào được.
  if (!hasContent(course)) {
    return (
      <div className={`card course-card lv-${course.level} disabled`} aria-disabled="true">
        {banner}
        <span className="card-body">
          {eyebrow}
          <h3>{course.title}</h3>
          <span className="meta">Chưa có nội dung</span>
        </span>
      </div>
    );
  }
  return (
    <a className={`card course-card lv-${course.level}`} href={routes.course(course.code)}>
      {banner}
      <span className="card-body">
        {eyebrow}
        <h3>{course.title}</h3>
        <span className="meta">{courseFacts(course)}</span>
        {stats.total > 0 && <ProgressBar stats={stats} label={`Tiến độ ${course.code.toUpperCase()}`} />}
      </span>
    </a>
  );
}
