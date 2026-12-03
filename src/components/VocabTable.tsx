import type { Term } from '../lib/schema';

export function VocabTable({ terms, title = 'Từ vựng' }: { terms: Term[]; title?: string }) {
  if (terms.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <div className="table-wrap">
        <table className="vocab">
          <thead>
            <tr>
              <th>Tiếng Việt</th>
              <th>Tiếng Anh</th>
              <th>Hán tự</th>
              <th>Pinyin</th>
            </tr>
          </thead>
          <tbody>
            {terms.map((t) => (
              <tr key={t.id}>
                <td>{t.vi}</td>
                <td lang="en">{t.en}</td>
                <td lang="zh-Hans" className="han">
                  {t.zh}
                </td>
                <td lang="zh-Latn-pinyin">{t.pinyin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
