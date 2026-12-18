import { useEffect, useState, type MouseEvent } from 'react';
import type { Course, Lesson } from '../lib/content';
import type { Heading } from '../lib/markdown';
import { routes } from '../lib/router';

/** Cột trái: các chương và bài của khóa, đánh dấu bài đang đọc và bài đã học. */
export function CourseNav({ course, current, done }: { course: Course; current: Lesson; done: ReadonlySet<string> }) {
  return (
    <nav className="course-nav" aria-label="Bài trong khóa">
      <a className="course-nav-title" href={routes.course(course.code)}>
        {course.code.toUpperCase()}. {course.title}
      </a>
      {course.chapters.map((chapter, i) => (
        <div key={chapter.dir} className="nav-chapter">
          <p className="nav-chapter-title">
            {i + 1}. {chapter.title}
          </p>
          <ul>
            {chapter.lessons.map((l) => (
              <li key={l.slug}>
                {l.written ? (
                  <a
                    href={routes.lesson(course.code, l.slug)}
                    className={l === current ? 'active' : undefined}
                    aria-current={l === current ? 'page' : undefined}
                  >
                    <span className={done.has(l.id) ? 'dot on' : 'dot'} aria-hidden="true" />
                    {l.title}
                  </a>
                ) : (
                  <span className="disabled">{l.title}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** Theo dõi mục đang đọc để tô sáng trong "Trong bài này". */
function useActiveHeading(ids: string[]): string | undefined {
  const [active, setActive] = useState<string | undefined>(ids[0]);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || ids.length === 0) return;
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => e !== null);
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-70px 0px -65% 0px' },
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

/** Cuộn tới mục trong bài mà không đổi hash (web dùng hash để điều hướng trang). */
function jump(e: MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function OnThisPage({ headings, href }: { headings: Heading[]; href: string }) {
  const ids = headings.map((h) => h.id);
  const active = useActiveHeading(ids);
  if (headings.length === 0) return null;
  return (
    <nav className="on-this-page" aria-label="Trong bài này">
      <p className="otp-title">Trong bài này</p>
      <ul>
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? 'sub' : undefined}>
            <a href={href} className={h.id === active ? 'active' : undefined} onClick={(e) => jump(e, h.id)}>
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Điện thoại: mục lục gập lại ở đầu bài. */
export function MobileToc({ headings, href }: { headings: Heading[]; href: string }) {
  if (headings.length === 0) return null;
  return (
    <details className="mobile-toc">
      <summary>Mục lục bài</summary>
      <ul>
        {headings
          .filter((h) => h.level === 2)
          .map((h) => (
            <li key={h.id}>
              <a href={href} onClick={(e) => jump(e, h.id)}>
                {h.text}
              </a>
            </li>
          ))}
      </ul>
    </details>
  );
}
