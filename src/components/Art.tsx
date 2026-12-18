import { COURSE_ART, HERO_ART } from '../lib/art';
import type { IconName } from '../lib/visual';

/** Ảnh banner của thẻ khóa theo mảng kiến thức. */
export function CourseArt({ name }: { name: IconName }) {
  return <svg className="course-art" viewBox="0 0 240 120" aria-hidden="true" dangerouslySetInnerHTML={{ __html: COURSE_ART[name] }} />;
}

/** Hình động ở đầu trang chủ: băng tải, cảm biến quang, tay robot, PLC. */
export function HeroArt() {
  return <svg className="hero-art" viewBox="0 0 440 260" aria-hidden="true" dangerouslySetInnerHTML={{ __html: HERO_ART }} />;
}
