import type { Course } from './content';

/** Sơ đồ lộ trình: vị trí từng khóa (cột, hàng) và đường nối từ khóa học trước sang khóa cần nó. */
const LAYOUT: Record<string, [number, number]> = {
  c1: [0, 0],
  c2: [1, 0],
  t6: [2, 0],
  c3: [1, 1],
  t1: [2, 1],
  t2: [3, 1],
  n2: [4, 1],
  n1: [4, 2],
  t3: [2, 3],
  n5: [4, 3],
  c4: [0, 4],
  t4: [2, 4],
  n3: [4, 4],
  c5: [0, 5],
  t5: [2, 5],
  n4: [4, 5],
};

/** Cặp đi đường vòng qua khe giữa hai cột (để không đè lên đường thẳng cùng cạnh). */
const VIA_GAP = new Set(['c2>t1', 't4>n4']);

export const MAP = { w: 172, h: 84, gx: 56, gy: 44, x0: 16, y0: 56 } as const;

export interface MapNode {
  course: Course;
  x: number;
  y: number;
}

export interface MapEdge {
  from: string;
  to: string;
  /** Đường gấp khúc, điểm cuối là mũi tên. */
  points: [number, number][];
}

export interface CourseMapData {
  nodes: MapNode[];
  edges: MapEdge[];
  width: number;
  height: number;
  /** Dải nền theo cấp: [x trái, x phải]. */
  bands: { level: number; left: number; right: number }[];
}

const colX = (c: number) => MAP.x0 + c * (MAP.w + MAP.gx);
const rowY = (r: number) => MAP.y0 + r * (MAP.h + MAP.gy);

/** Dựng sơ đồ; khóa nào chưa có chỗ trong LAYOUT thì trả undefined (không vẽ sơ đồ). */
export function buildCourseMap(courses: Course[]): CourseMapData | undefined {
  if (courses.length === 0 || courses.some((c) => !LAYOUT[c.code])) return undefined;
  const byCode = new Map(courses.map((c) => [c.code, c]));
  const nodes = courses.map((course) => {
    const [c, r] = LAYOUT[course.code];
    return { course, x: colX(c), y: rowY(r) };
  });
  const pos = new Map(nodes.map((n) => [n.course.code, n]));
  const edges: MapEdge[] = [];
  for (const to of courses) {
    for (const from of to.prerequisites) {
      const a = pos.get(from);
      const b = pos.get(to.code);
      if (!a || !b || !byCode.has(from)) continue;
      const right = a.x + MAP.w;
      const tip = b.x - 1;
      const mid = (f: number, n: MapNode) => n.y + Math.round(MAP.h * f);
      let points: [number, number][];
      if (a.y === b.y) points = [[right, mid(0.5, a)], [tip, mid(0.5, b)]];
      else if (VIA_GAP.has(`${from}>${to.code}`)) {
        const xm = right + MAP.gx / 2;
        points = [[right, mid(2 / 3, a)], [xm, mid(2 / 3, a)], [xm, mid(1 / 3, b)], [tip, mid(1 / 3, b)]];
      } else {
        const cx = a.x + MAP.w / 2;
        points = [[cx, a.y + MAP.h], [cx, mid(0.5, b)], [tip, mid(0.5, b)]];
      }
      edges.push({ from, to: to.code, points });
    }
  }
  const cols = nodes.map((n) => (n.x - MAP.x0) / (MAP.w + MAP.gx));
  const rows = nodes.map((n) => (n.y - MAP.y0) / (MAP.h + MAP.gy));
  const maxCol = Math.max(...cols);
  const maxRow = Math.max(...rows);
  const bands = [1, 2, 3].flatMap((level) => {
    const xs = nodes.filter((n) => n.course.level === level).map((n) => n.x);
    return xs.length ? [{ level, left: Math.min(...xs) - 12, right: Math.max(...xs) + MAP.w + 12 }] : [];
  });
  return {
    nodes,
    edges,
    bands,
    width: colX(maxCol) + MAP.w + MAP.x0,
    height: rowY(maxRow) + MAP.h + 16,
  };
}
