import { HeroArt } from '../components/Art';
import { CourseCard } from '../components/CourseCard';
import { CourseTree } from '../components/CourseTree';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import type { Catalog, Course, Lesson } from '../lib/content';
import { catalog } from '../lib/content-source';
import { continueLesson, courseStats, lessonStats, type Progress } from '../lib/progress';
import { routes, useDocumentTitle } from '../lib/router';
import { SidePanel, useSidebar } from '../lib/sidebar';
import { useProgress } from '../lib/use-progress';
import { courseIcon, LEVEL_BLURB } from '../lib/visual';

/** Các khóa đã bắt đầu mà còn bài chưa học; khóa mở gần nhất đứng đầu. */
function inProgress(cat: Catalog, p: Progress): { course: Course; lesson: Lesson }[] {
  const codes = Object.keys(p.lastByCourse);
  const lastCode = p.last?.code;
  codes.sort((a, b) => Number(b === lastCode) - Number(a === lastCode));
  return codes.flatMap((code) => {
    const course = cat.courseByCode.get(code);
    const lesson = course && continueLesson(course, p);
    return course && lesson ? [{ course, lesson }] : [];
  });
}

export function RoadmapPage() {
  useDocumentTitle();
  const { open } = useSidebar();
  const { progress, done } = useProgress();
  const allLessons = catalog.courses.flatMap((c) => c.lessons.filter((l) => l.written));
  const overall = lessonStats(allLessons, done);
  const pending = catalog.courses.filter((c) => c.status === 'cho-duyet').length;
  const resume = inProgress(catalog, progress);

  return (
    <div className={open ? 'with-side open' : 'with-side'}>
      <SidePanel className="side">
        <CourseTree catalog={catalog} progress={progress} done={done} />
      </SidePanel>
      <div className="home">
        <section className="hero">
          <div className="hero-text rv">
            <h1>Lộ trình học</h1>
            <p className="lead">
              {catalog.courses.length} khóa chia 3 cấp: điện, cảm biến, PLC, chuyển động, truyền thông, robot, xử lý ảnh và an toàn máy. Thứ tự
              chỉ là gợi ý, học khóa nào trước cũng được.
            </p>
            <ul className="stats" aria-label="Tổng quan">
              <li>
                <strong>{catalog.courses.length}</strong> khóa
              </li>
              <li>
                <strong>{allLessons.length}</strong> bài học
              </li>
              <li>
                <strong>{overall.percent}%</strong> đã học
              </li>
            </ul>
            {pending > 0 && <p className="small muted">{pending} khóa đang chờ anh duyệt; bài chưa duyệt có nhãn "Chưa kiểm".</p>}
          </div>
          <div className="hero-art-box">
            <HeroArt />
          </div>
        </section>

        {resume.length > 0 && (
          <section className="shelf rv">
            <h2>Đang học</h2>
            <div className="row">
              {resume.map(({ course, lesson }) => (
                <a key={course.code} className={`resume lv-${course.level}`} href={routes.lesson(course.code, lesson.slug)}>
                  <span className="resume-icon">
                    <Icon name={courseIcon(course.code)} />
                  </span>
                  <span className="resume-text">
                    <span className="eyebrow">
                      {course.code.toUpperCase()} · {course.title}
                    </span>
                    <span className="resume-title">Học tiếp: {lesson.title}</span>
                    <ProgressBar stats={courseStats(course, done)} label={`Tiến độ ${course.code.toUpperCase()}`} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {catalog.levels.map((level) => (
          <section key={level.level} className={`shelf rv lv-${level.level}`}>
            <div className="level-head">
              <span className="level-num" aria-hidden="true">
                {level.level}
              </span>
              <div className="grow">
                <h2>
                  Cấp {level.level}: {level.title}
                </h2>
                <p className="muted small">{LEVEL_BLURB[level.level]}</p>
              </div>
            </div>
            {level.courses.length > 0 ? (
              <div className="row">
                {level.courses.map((course) => (
                  <CourseCard key={course.code} course={course} done={done} />
                ))}
              </div>
            ) : (
              <p className="muted">Chưa có khóa.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
