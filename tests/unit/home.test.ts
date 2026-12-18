import { describe, expect, it } from 'vitest';
import { buildCatalog } from '../../src/lib/content';
import { buildCourseMap } from '../../src/lib/course-map';
import { availablePaths, LEARNING_PATHS, orderProblems } from '../../src/lib/learning-paths';
import { readContent } from '../helpers/read-content';

// Nội dung thật: con đường gợi ý và sơ đồ phải khớp phần "học trước" trong course.json.
const real = buildCatalog(readContent('content'));
const fixture = buildCatalog(readContent('tests/fixtures/content'));

describe('con đường học gợi ý', () => {
  it('mọi khóa đều có thật và đứng sau khóa cần học trước', () => {
    expect(availablePaths(real)).toHaveLength(LEARNING_PATHS.length);
    for (const path of LEARNING_PATHS) expect(orderProblems(path, real), path.title).toEqual([]);
  });

  it('bỏ con đường có khóa chưa có trong danh mục', () => {
    expect(availablePaths(fixture)).toEqual([]);
  });

  it('báo sai thứ tự', () => {
    expect(orderProblems({ title: 'x', icon: 'plc', codes: ['t1', 'c3'], desc: '' }, real)).toEqual(['c3 phải đứng trước t1']);
  });
});

describe('sơ đồ lộ trình', () => {
  it('đủ 16 khóa, mỗi cặp học trước có một mũi tên, không hai khóa trùng chỗ', () => {
    const map = buildCourseMap(real.courses)!;
    expect(map.nodes).toHaveLength(16);
    const pairs = real.courses.flatMap((c) => c.prerequisites.map((p) => `${p}>${c.code}`)).sort();
    expect(map.edges.map((e) => `${e.from}>${e.to}`).sort()).toEqual(pairs);
    expect(new Set(map.nodes.map((n) => `${n.x},${n.y}`)).size).toBe(16);
  });

  it('đường nối chỉ gồm đoạn ngang hoặc dọc, mũi tên dừng ngay mép trái khóa đích', () => {
    const map = buildCourseMap(real.courses)!;
    const at = new Map(map.nodes.map((n) => [n.course.code, n]));
    for (const e of map.edges) {
      e.points.slice(1).forEach(([x, y], i) => {
        const [px, py] = e.points[i];
        expect(x === px || y === py, `${e.from}>${e.to}`).toBe(true);
      });
      expect(e.points[e.points.length - 1][0]).toBe(at.get(e.to)!.x - 1);
    }
  });

  it('khóa chưa có vị trí thì không vẽ sơ đồ', () => {
    expect(buildCourseMap([{ ...real.courses[0], code: 'x9' }])).toBeUndefined();
  });
});
