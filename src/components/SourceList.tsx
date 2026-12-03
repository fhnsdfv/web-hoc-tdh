import { SOURCE_TYPE_LABELS, type Source } from '../lib/schema';

export function SourceList({ sources, title = 'Nguồn tham khảo' }: { sources: Source[]; title?: string }) {
  if (sources.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ol className="sources">
        {sources.map((s) => (
          <li key={s.id}>
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
            ) : (
              s.title
            )}
            {s.author && ` – ${s.author}`}{' '}
            <span className="muted small">
              ({[SOURCE_TYPE_LABELS[s.type], s.license].filter(Boolean).join(', ')})
            </span>
            {s.note && <div className="muted small">{s.note}</div>}
          </li>
        ))}
      </ol>
    </section>
  );
}
