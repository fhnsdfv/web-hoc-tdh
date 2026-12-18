import { useRef, type HTMLAttributes, type MouseEvent, type PointerEvent, type ReactNode } from 'react';

/**
 * Hàng cuộn ngang không thanh trượt. Chuột: nhấn giữ rồi kéo để lướt
 * (kéo xong thả ra thì không mở nhầm link). Điện thoại, touchpad: vuốt như thường.
 */
export function DragScroll({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      ref.current?.classList.add('dragging');
    }
    if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
  };
  const end = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    ref.current?.classList.remove('dragging');
    if (d.moved) {
      justDragged.current = true;
      setTimeout(() => {
        justDragged.current = false;
      }, 0);
    }
  };
  const click = (e: MouseEvent) => {
    if (justDragged.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      {...rest}
      ref={ref}
      className={`drag-scroll ${className}`.trim()}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={end}
      onPointerLeave={end}
      onClickCapture={click}
      onDragStart={(e) => e.preventDefault()}
    >
      {children}
    </div>
  );
}
