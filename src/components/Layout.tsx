import type { ReactNode } from 'react';
import { APP_NAME, routes } from '../lib/router';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="topbar">
        <a className="brand" href={routes.roadmap()}>
          {APP_NAME}
        </a>
        <nav aria-label="Điều hướng chính">
          <a href={routes.roadmap()}>Lộ trình</a>
          <a href={routes.search()}>Tìm kiếm</a>
        </nav>
      </header>
      <main className="container">{children}</main>
    </>
  );
}
