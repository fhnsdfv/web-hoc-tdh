import { COURSE_ART, HERO_ART } from '../lib/art';
import type { IconName } from '../lib/visual';

/** Ảnh banner của thẻ khóa theo mảng kiến thức. */
export function CourseArt({ name }: { name: IconName }) {
  return <svg className="course-art" viewBox="0 0 240 120" aria-hidden="true" dangerouslySetInnerHTML={{ __html: COURSE_ART[name] }} />;
}

/** Hình động ở đầu trang chủ: cell sản xuất gồm tủ điện (PLC, HMI, tháp đèn), robot, băng tải, camera vision. */
export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 640 400"
      role="img"
      aria-label="Cell sản xuất: tủ điện có PLC và HMI, robot gắp đặt, băng tải, camera vision kiểm tra"
      dangerouslySetInnerHTML={{ __html: HERO_ART }}
    />
  );
}
