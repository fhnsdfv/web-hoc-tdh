import { useEffect, useMemo, useState } from 'react';
import { catalog } from '../lib/content-source';
import { routes, useDocumentTitle } from '../lib/router';
import { buildIndex, search, type SearchEntry, type SearchKind } from '../lib/search';

const GROUPS: { kind: SearchKind; title: string }[] = [
  { kind: 'term', title: 'Từ vựng' },
  { kind: 'course', title: 'Khóa học' },
  { kind: 'lesson', title: 'Bài học' },
];

let index: SearchEntry[] | undefined;
const getIndex = () => (index ??= buildIndex(catalog));

export function SearchPage({ initialQuery }: { initialQuery: string }) {
  useDocumentTitle('Tìm kiếm');
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => search(getIndex(), query), [query]);

  // Giữ từ khóa trên thanh địa chỉ mà không tạo thêm lịch sử duyệt.
  useEffect(() => {
    history.replaceState(null, '', routes.search(query.trim()));
  }, [query]);

  return (
    <>
      <h1>Tìm kiếm</h1>
      <input
        className="search-input"
        type="search"
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Gõ có dấu hoặc không dấu, Hán tự, pinyin…"
        aria-label="Từ khóa tìm kiếm"
      />
      {query.trim() !== '' && <p className="muted small">{results.length > 0 ? `${results.length} kết quả` : 'Không có kết quả.'}</p>}
      {GROUPS.map(({ kind, title }) => {
        const items = results.filter((r) => r.entry.kind === kind);
        if (items.length === 0) return null;
        return (
          <section key={kind}>
            <h2>{title}</h2>
            <ul className="results">
              {items.map(({ entry, snippet }) => (
                <li key={entry.href ?? entry.title}>
                  {entry.href ? <a href={entry.href}>{entry.title}</a> : <strong>{entry.title}</strong>}
                  <div className="muted small">{entry.subtitle}</div>
                  {snippet && <p className="snippet">{snippet}</p>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
