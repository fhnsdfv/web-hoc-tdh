import { hasContent, type Course } from '../lib/content';
import { buildCourseMap, MAP } from '../lib/course-map';
import { courseStats } from '../lib/progress';
import { routes } from '../lib/router';
import { LEVELS } from '../lib/schema';
import { DragScroll } from './DragScroll';

/** Sơ đồ 16 khóa theo cấp, mũi tên từ khóa cần học trước. */
export function CourseMap({ courses, done }: { courses: Course[]; done: ReadonlySet<string> }) {
  const map = buildCourseMap(courses);
  if (!map) return null;
  const label = (code: string) => code.toUpperCase();
  return (
    <DragScroll className="map-scroll">
      <div className="course-map" style={{ width: map.width, height: map.height }}>
        {map.bands.map((b) => (
          <div key={b.level} className={`map-band lv-${b.level}`} style={{ left: b.left, width: b.right - b.left, height: map.height - 16 }}>
            <span className="map-band-title">
              Cấp {b.level}: {LEVELS.find((l) => l.level === b.level)?.title}
            </span>
          </div>
        ))}
        <svg className="map-lines" width={map.width} height={map.height} aria-hidden="true">
          <defs>
            <marker id="map-arrow" orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible">
              <path d="M0 0 L4 2 L0 4 Z" />
            </marker>
          </defs>
          {map.edges.map((e) => (
            <polyline key={`${e.from}-${e.to}`} points={e.points.map((p) => p.join(',')).join(' ')} markerEnd="url(#map-arrow)" />
          ))}
        </svg>
        {map.nodes.map(({ course, x, y }) => {
          const pre = course.prerequisites.map(label).join(', ');
          const s = courseStats(course, done);
          const state = s.total > 0 && s.done === s.total ? ' finished' : s.done > 0 ? ' started' : '';
          const inner = (
            <span>
              <b className={`map-code lv-${course.level}`}>{label(course.code)}</b>
              <span className="muted"> · {course.lessons.length ? `${course.lessons.length} bài` : 'chưa có bài'}</span>
              <br />
              {course.title}
              {s.done > 0 && (
                <>
                  <span className="visually-hidden"> · đã học {s.done}/{s.total} bài</span>
                  <span className="map-progress" aria-hidden="true">
                    <span style={{ width: `${s.percent}%` }} />
                  </span>
                </>
              )}
            </span>
          );
          const style = { left: x, top: y, width: MAP.w, height: MAP.h };
          return hasContent(course) ? (
            <a key={course.code} className={`map-node lv-${course.level}${state}`} style={style} href={routes.course(course.code)} title={pre ? `Học trước: ${pre}` : undefined}>
              {inner}
            </a>
          ) : (
            <span key={course.code} className="map-node disabled" style={style} aria-disabled="true">
              {inner}
            </span>
          );
        })}
      </div>
    </DragScroll>
  );
}
