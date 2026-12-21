import { useState, type FormEvent, type ReactNode } from 'react';
import { APP_NAME, routes, type Route } from '../lib/router';
import { useSidebar } from '../lib/sidebar';

/** Trang nào có thanh bên thì có nút ẩn/hiện trên thanh đầu trang. */
const TOGGLES: Partial<Record<Route['page'], { label: string; controls: string }>> = {
  roadmap: { label: 'Khóa học', controls: 'course-tree' },
  lesson: { label: 'Bài học', controls: 'lesson-list' },
};

function HeaderSearch() {
  const [q, setQ] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    location.hash = routes.search(q.trim());
  };
  return (
    <form className="header-search" role="search" onSubmit={submit}>
      <label className="visually-hidden" htmlFor="header-q">
        Tìm nhanh
      </label>
      <input id="header-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm bài, thuật ngữ, Hán tự, pinyin…" />
    </form>
  );
}

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const { open, toggle } = useSidebar();
  const t = TOGGLES[route.page];
  return (
    <>
      <header className="topbar">
        {t && (
          <button type="button" className={open ? 'nav-toggle on' : 'nav-toggle'} onClick={toggle} aria-expanded={open} aria-controls={t.controls}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            {t.label}
          </button>
        )}
        <a className="brand" href={routes.roadmap()}>
          <span className="brand-mark">
            {/* Ký hiệu ladder: hai thanh nguồn, tiếp điểm thường mở và cuộn dây. */}
            <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#2dd4bf" />
              <path d="M6 7v18M26 7v18M6 16h5M11 11v10M15 11v10M15 16h3M24 16h2" stroke="#0b1e33" strokeWidth="2.4" fill="none" strokeLinecap="round" />
              <circle cx="21" cy="16" r="3" stroke="#0b1e33" strokeWidth="2.4" fill="none" />
            </svg>
          </span>
          <span className="brand-text">
            <span className="brand-name">{APP_NAME}</span>
            <span className="brand-tag">PLC · Robot · Vision</span>
          </span>
        </a>
        {route.page !== 'search' && <HeaderSearch />}
        <nav className="topnav" aria-label="Điều hướng chính">
          <a href={routes.roadmap()} aria-current={route.page === 'roadmap' ? 'page' : undefined}>
            Lộ trình
          </a>
          <a href={routes.search()} aria-current={route.page === 'search' ? 'page' : undefined}>
            Tìm kiếm
          </a>
        </nav>
      </header>
      <main className={`container page-${route.page}`}>{children}</main>
    </>
  );
}
