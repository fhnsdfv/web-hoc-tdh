import type { CSSProperties } from 'react';
import { HeroArt } from '../components/Art';
import { CourseCard } from '../components/CourseCard';
import { CourseMap } from '../components/CourseMap';
import { DragScroll } from '../components/DragScroll';
import { PathCard } from '../components/PathCard';
import { CourseTree } from '../components/CourseTree';
import { Icon } from '../components/Icon';
import { ProgressBar } from '../components/ProgressBar';
import { hasContent, type Catalog, type Course, type Lesson } from '../lib/content';
import { catalog } from '../lib/content-source';
import { availablePaths } from '../lib/learning-paths';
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
  const paths = availablePaths(catalog);
  const firstCourse = catalog.courses.find(hasContent);

  return (
    <div className={open ? 'with-side open' : 'with-side'}>
      <SidePanel className="side">
        <CourseTree catalog={catalog} progress={progress} done={done} />
      </SidePanel>
      <div className="home">
        <section className="hero-band" aria-labelledby="tieu-de">
          <div className="hero">
            <div className="hero-text rv">
              <p className="hero-eyebrow">
                Lộ trình học · {catalog.courses.length} khóa · {allLessons.length} bài
                {overall.done > 0 && ` · đã học ${overall.percent}%`}
              </p>
              <h1 id="tieu-de">
                Lộ trình <br />
                <span className="hero-accent">Tự động hóa</span>
              </h1>
              <p className="lead">
                Lộ trình tự động hóa cho kỹ sư: điện, cảm biến, PLC, chuyển động, truyền thông, robot, xử lý ảnh và an toàn máy. Thứ tự chỉ là
                gợi ý, học khóa nào trước cũng được.
              </p>
              {pending > 0 && <p className="small hero-note">{pending} khóa đang chờ anh duyệt; bài chưa duyệt có nhãn "Chưa kiểm".</p>}
              {resume.length > 0 ? (
                <div className="hero-resume" aria-labelledby="dang-hoc">
                  <h2 id="dang-hoc" className="hero-label">
                    Đang học
                  </h2>
                  <DragScroll className="row">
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
                  </DragScroll>
                </div>
              ) : (
                firstCourse && (
                  <a className="hero-cta" href={routes.course(firstCourse.code)}>
                    Bắt đầu học: {firstCourse.code.toUpperCase()}. {firstCourse.title} →
                  </a>
                )
              )}
              {catalog.courses.length > 0 && (
                <button type="button" className="hero-link" onClick={() => document.getElementById('so-do')?.scrollIntoView({ behavior: 'smooth' })}>
                  Xem sơ đồ lộ trình ↓
                </button>
              )}
            </div>
            <div className="hero-art-box">
              <HeroArt />
            </div>
          </div>
        </section>

        {paths.length > 0 && (
          <section className="shelf rv" aria-labelledby="con-duong">
            <div className="shelf-head">
              <h2 id="con-duong">Con đường học gợi ý</h2>
              <p className="muted small">Chọn theo mục tiêu công việc; thứ tự khóa xếp theo khóa cần học trước.</p>
            </div>
            <DragScroll className="row row-grid paths">
              {paths.map(({ path, courses }) => (
                <PathCard key={path.title} path={path} courses={courses} done={done} />
              ))}
            </DragScroll>
          </section>
        )}

        {catalog.courses.length > 0 && (
          <section className="shelf rv" aria-labelledby="so-do">
            <div className="shelf-head">
              <h2 id="so-do">Sơ đồ lộ trình</h2>
              <p className="muted small">Mũi tên chỉ khóa cần học trước. Bấm vào khóa để mở.</p>
            </div>
            <CourseMap courses={catalog.courses} done={done} />
          </section>
        )}

        {catalog.levels.map((level) => (
          <section key={level.level} className={`shelf rv lv-${level.level}`} aria-labelledby={`cap-${level.level}`}>
            <div className="level-head">
              <span className="level-num" aria-hidden="true">
                {level.level}
              </span>
              <div className="grow">
                <h2 id={`cap-${level.level}`}>
                  Cấp {level.level}: {level.title}
                </h2>
                <p className="muted small">{LEVEL_BLURB[level.level]}</p>
              </div>
            </div>
            {level.courses.length > 0 ? (
              <DragScroll className="row row-grid one-line" style={{ '--n': level.courses.length } as CSSProperties}>
                {level.courses.map((course) => (
                  <CourseCard key={course.code} course={course} done={done} />
                ))}
              </DragScroll>
            ) : (
              <p className="muted">Chưa có khóa.</p>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
