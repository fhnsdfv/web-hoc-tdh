import { routes, useDocumentTitle } from '../lib/router';

export function NotFoundPage() {
  useDocumentTitle('Không tìm thấy');
  return (
    <>
      <h1>Không tìm thấy trang</h1>
      <p>Đường dẫn không đúng, hoặc khóa/bài đã đổi tên.</p>
      <p>
        <a className="button" href={routes.roadmap()}>
          Về Lộ trình
        </a>
      </p>
    </>
  );
}
