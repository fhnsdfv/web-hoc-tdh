/** Hình thức hiển thị: biểu tượng theo mảng kiến thức của khóa, mô tả ngắn của từng cấp. */
export type IconName = 'bolt' | 'sensor' | 'plc' | 'robot' | 'camera' | 'motion' | 'network' | 'gauge' | 'shield';

const ICON_BY_CODE: Record<string, IconName> = {
  c1: 'bolt',
  c2: 'sensor',
  c3: 'plc',
  c4: 'robot',
  c5: 'camera',
  t1: 'plc',
  t2: 'motion',
  t3: 'network',
  t4: 'robot',
  t5: 'camera',
  t6: 'gauge',
  n1: 'plc',
  n2: 'motion',
  n3: 'robot',
  n4: 'camera',
  n5: 'shield',
};

export const courseIcon = (code: string): IconName => ICON_BY_CODE[code] ?? 'plc';

export const LEVEL_BLURB: Record<number, string> = {
  1: 'Nền tảng: điện, cảm biến, PLC, robot và xử lý ảnh nhập môn.',
  2: 'Làm máy thật: lập trình có cấu trúc, chuyển động, truyền thông, robot, vision, PID.',
  3: 'Chuyên sâu: OOP và PackML, đồng bộ nhiều trục, động học robot, vision 3D, an toàn máy.',
};
