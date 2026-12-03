import type { Stats } from '../lib/progress';

export function ProgressBar({ stats, label }: { stats: Stats; label: string }) {
  return (
    <div className="progress-row">
      <div className="progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={stats.percent}>
        <div className="progress-fill" style={{ width: `${stats.percent}%` }} />
      </div>
      <span className="progress-text">
        {stats.done}/{stats.total} bài · {stats.percent}%
      </span>
    </div>
  );
}
