import type { IconName } from '../lib/visual';

/** Biểu tượng nét đơn giản, vẽ bằng SVG để không phụ thuộc font emoji. */
const PATHS: Record<IconName, string> = {
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  sensor: 'M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8',
  plc: 'M4 5h16v14H4zM8 5v14M4 9h4M4 13h4M11 9h6M11 13h6M11 16h3',
  robot: 'M4 20h8M8 20v-3l3-6 5-3M16 8l3 2M19 10l1 3M11 11a1.5 1.5 0 1 0 0.01 0',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3zM12 13.5m-3.5 0a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0',
  motion: 'M3 17c3 0 4-10 9-10s6 10 9 10M3 21h18M12 7V3',
  network: 'M12 4v5M5 15v-3h14v3M3 15h4v5H3zM10 15h4v5h-4zM17 15h4v5h-4zM10 4h4v5h-4z',
  gauge: 'M4 16a8 8 0 1 1 16 0M12 16l4-5M8 20h8',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4',
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
