import { Marked } from 'marked';
import { useMemo } from 'react';

const marked = new Marked({ gfm: true });

/** Hiển thị Markdown của bài. Nội dung lấy từ repo (đã qua PR) nên được tin cậy. */
export function Markdown({ source }: { source: string }) {
  const html = useMemo(() => marked.parse(source, { async: false }), [source]);
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
