import { STATUS_LABELS, type CourseStatus } from '../lib/schema';

export function StatusBadge({ status }: { status: CourseStatus }) {
  return <span className={`badge status-${status}`}>{STATUS_LABELS[status]}</span>;
}

/** Nhãn cho bài đã viết nhưng anh chưa duyệt. */
export function UnverifiedBadge() {
  return <span className="badge badge-warn">Chưa kiểm</span>;
}
