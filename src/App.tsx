import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { routeKey, useRoute, type Route } from './lib/router';
import { SidebarProvider } from './lib/sidebar';
import { CoursePage } from './pages/CoursePage';
import { LessonPage } from './pages/LessonPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { SearchPage } from './pages/SearchPage';
import { ChapterSummaryPage, CourseSummaryPage } from './pages/SummaryPages';

function renderPage(route: Route) {
  switch (route.page) {
    case 'roadmap':
      return <RoadmapPage />;
    case 'course':
      return <CoursePage code={route.code} />;
    case 'lesson':
      return <LessonPage code={route.code} slug={route.slug} />;
    case 'chapter-summary':
      return <ChapterSummaryPage code={route.code} chapter={route.chapter} />;
    case 'course-summary':
      return <CourseSummaryPage code={route.code} />;
    case 'search':
      return <SearchPage key={route.query} initialQuery={route.query} />;
    case 'not-found':
      return <NotFoundPage />;
  }
}

export function App() {
  const route = useRoute();
  const key = routeKey(route);
  // Thân hàm phải là khối {}: Chromium mới cho scrollTo trả về Promise, React sẽ hiểu nhầm là hàm dọn dẹp.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [key]);
  return (
    <SidebarProvider route={route}>
      <Layout route={route}>{renderPage(route)}</Layout>
    </SidebarProvider>
  );
}
