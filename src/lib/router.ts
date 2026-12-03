import { useEffect, useState } from 'react';

export const APP_NAME = 'Học Tự động hóa';

export type Route =
  | { page: 'roadmap' }
  | { page: 'course'; code: string }
  | { page: 'lesson'; code: string; slug: string }
  | { page: 'chapter-summary'; code: string; chapter: string }
  | { page: 'course-summary'; code: string }
  | { page: 'search'; query: string }
  | { page: 'not-found' };

/** Đường dẫn các trang (điều hướng bằng hash để chạy được trên mọi host tĩnh). */
export const routes = {
  roadmap: () => '#/',
  course: (code: string) => `#/khoa/${code}`,
  lesson: (code: string, slug: string) => `#/khoa/${code}/bai/${slug}`,
  chapterSummary: (code: string, chapter: string) => `#/khoa/${code}/tom-tat/${chapter}`,
  courseSummary: (code: string) => `#/khoa/${code}/tong-ket`,
  search: (query = '') => (query ? `#/tim-kiem?q=${encodeURIComponent(query)}` : '#/tim-kiem'),
};

export function parseHash(hash: string): Route {
  const raw = hash.replace(/^#/, '');
  const q = raw.indexOf('?');
  const path = q >= 0 ? raw.slice(0, q) : raw;
  let parts: string[];
  try {
    parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    return { page: 'not-found' };
  }

  if (parts.length === 0) return { page: 'roadmap' };
  if (parts[0] === 'tim-kiem' && parts.length === 1) {
    return { page: 'search', query: new URLSearchParams(q >= 0 ? raw.slice(q + 1) : '').get('q') ?? '' };
  }
  if (parts[0] === 'khoa' && parts[1]) {
    const [, code, kind, arg] = parts;
    if (parts.length === 2) return { page: 'course', code };
    if (parts.length === 3 && kind === 'tong-ket') return { page: 'course-summary', code };
    if (parts.length === 4 && kind === 'bai') return { page: 'lesson', code, slug: arg };
    if (parts.length === 4 && kind === 'tom-tat') return { page: 'chapter-summary', code, chapter: arg };
  }
  return { page: 'not-found' };
}

/** Khóa nhận diện trang; trang tìm kiếm không tính từ khóa để gõ không bị cuộn lên đầu. */
export function routeKey(route: Route): string {
  return route.page === 'search' ? 'search' : JSON.stringify(route);
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}
