import type { Catalog } from '../lib/content';
import type { Progress } from '../lib/progress';
import { continueLesson } from '../lib/progress';
import { routes } from '../lib/router';

/** Thanh bên trang chủ: cấp → khóa (gập/mở) → chương → bài. Khóa đang học mở sẵn. */
export function CourseTree({ catalog, progress, done }: { catalog: Catalog; progress: Progress; done: ReadonlySet<string> }) {
  const currentCode = progress.last?.code;
  return (
    <nav id="course-tree" className="course-tree" aria-label="Khóa học và bài học">
      <p className="side-title">Khóa học</p>
      {catalog.levels.map((level) => (
        <div key={level.level} className={`tree-level lv-${level.level}`}>
          <p className="tree-level-title">
            <span className="lv-dot" aria-hidden="true" />
            Cấp {level.level}: {level.title}
          </p>
          {level.courses.map((course) => {
            const open = course.code === currentCode;
            const next = open ? continueLesson(course, progress) : undefined;
            return (
              <details key={course.code} className="tree-course" open={open}>
                <summary>
                  <span className="tree-code">{course.code.toUpperCase()}</span>
                  <span className="grow">{course.title}</span>
                  <span className="tree-count">{course.lessons.length}</span>
                </summary>
                <div className="tree-body">
                  <a className="tree-overview" href={routes.course(course.code)}>
                    Trang khóa →
                  </a>
                  {course.chapters.map((chapter, i) => (
                    <div key={chapter.dir}>
                      <p className="tree-chapter">
                        {i + 1}. {chapter.title}
                      </p>
                      {chapter.lessons.map((l) => {
                        const cls = ['tree-lesson', l === next ? 'current' : '', done.has(l.id) ? 'done' : ''].filter(Boolean).join(' ');
                        return l.written ? (
                          <a key={l.slug} className={cls} href={routes.lesson(course.code, l.slug)}>
                            <span className="dot" aria-hidden="true" />
                            {l.title}
                          </a>
                        ) : (
                          <span key={l.slug} className={`${cls} disabled`}>
                            <span className="dot" aria-hidden="true" />
                            {l.title}
                          </span>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
