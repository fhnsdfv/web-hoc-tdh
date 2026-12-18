import { useMemo } from 'react';
import { renderMarkdown } from '../lib/markdown';

/** Hiển thị Markdown của bài. Nội dung lấy từ repo (đã qua PR) nên được tin cậy. */
export function Markdown({ source }: { source: string }) {
  const { html } = useMemo(() => renderMarkdown(source), [source]);
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
