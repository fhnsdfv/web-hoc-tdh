import type { Catalog, Course } from './content';
import type { IconName } from './visual';

/** Con đường học gợi ý trên trang chủ: chuỗi khóa xếp theo khóa cần học trước. */
export interface LearningPath {
  title: string;
  icon: IconName;
  codes: string[];
  desc: string;
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    title: 'Lập trình PLC làm máy',
    icon: 'plc',
    codes: ['c1', 'c2', 'c3', 't1', 't3', 'n1'],
    desc: 'Từ điện cơ bản đến chương trình PLC có cấu trúc, truyền thông, HMI và lập trình hướng đối tượng.',
  },
  {
    title: 'Chuyển động và servo',
    icon: 'motion',
    codes: ['c1', 'c2', 'c3', 't1', 't2', 'n2'],
    desc: 'Điều khiển trục servo: về gốc, định vị, gear và cam điện tử, chỉnh gain.',
  },
  {
    title: 'Robot và vision',
    icon: 'robot',
    codes: ['c4', 'c5', 't4', 't5', 'n3', 'n4'],
    desc: 'Robot công nghiệp và hệ vision dẫn robot, từ nhập môn đến động học và vision 3D.',
  },
  {
    title: 'Điều khiển quá trình',
    icon: 'gauge',
    codes: ['c1', 'c2', 't6'],
    desc: 'Đo nhiệt độ, áp suất, mức, lưu lượng và chỉnh PID cho vòng điều khiển.',
  },
  {
    title: 'Hệ thống và an toàn máy',
    icon: 'shield',
    codes: ['c1', 'c3', 't3', 'n5'],
    desc: 'Kết nối máy lên MES qua OPC UA, an ninh mạng và an toàn máy theo ISO 13849.',
  },
];

/** Chỉ giữ con đường mà mọi khóa đều có trong danh mục; trả kèm danh sách khóa. */
export function availablePaths(catalog: Catalog, paths = LEARNING_PATHS): { path: LearningPath; courses: Course[] }[] {
  return paths.flatMap((path) => {
    const courses = path.codes.map((c) => catalog.courseByCode.get(c));
    return courses.every((c): c is Course => c !== undefined) ? [{ path, courses }] : [];
  });
}

/**
 * Con đường có đúng thứ tự không: mỗi khóa học trước (nếu nằm trong con đường) phải đứng trước khóa cần nó.
 * Trả về các cặp sai, rỗng là đúng.
 */
export function orderProblems(path: LearningPath, catalog: Catalog): string[] {
  const problems: string[] = [];
  path.codes.forEach((code, i) => {
    for (const pre of catalog.courseByCode.get(code)?.prerequisites ?? []) {
      const j = path.codes.indexOf(pre);
      if (j > i) problems.push(`${pre} phải đứng trước ${code}`);
    }
  });
  return problems;
}
