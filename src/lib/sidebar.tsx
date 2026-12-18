import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { routeKey, type Route } from './router';

/** Trạng thái thanh bên (cây khóa học ở trang chủ, danh sách bài ở trang bài học): mặc định ẩn. */
interface SidebarState {
  open: boolean;
  toggle: () => void;
  close: () => void;
}

const SidebarContext = createContext<SidebarState>({ open: false, toggle: () => {}, close: () => {} });

/** Màn hình hẹp hơn mức này thì thanh bên phủ lên nội dung (khớp CSS). */
const OVERLAY_MAX = 1023;

export function SidebarProvider({ route, children }: { route: Route; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  // Đổi loại trang thì đóng. Trên điện thoại, chuyển sang bài khác cũng đóng để thấy nội dung.
  const prev = useRef(route);
  useEffect(() => {
    const before = prev.current;
    prev.current = route;
    if (before.page !== route.page) setOpen(false);
    else if (routeKey(before) !== routeKey(route) && window.innerWidth <= OVERLAY_MAX) setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const value = useMemo(() => ({ open, toggle, close }), [open, toggle, close]);
  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

export const useSidebar = () => useContext(SidebarContext);

/** Thanh bên kèm lớp nền mờ (chỉ hiện khi thanh bên phủ lên nội dung); bấm nền để đóng. */
export function SidePanel({ className, id, children }: { className: string; id?: string; children: ReactNode }) {
  const { open, close } = useSidebar();
  if (!open) return null;
  return (
    <>
      <div className="side-backdrop" onClick={close} aria-hidden="true" />
      <aside className={className} id={id}>
        {children}
      </aside>
    </>
  );
}
