import { useMemo, useSyncExternalStore } from 'react';
import { STORAGE_KEY, loadProgress, markOpened, saveProgress, setDone, type Progress } from './progress';

/** localStorage có thể bị chặn (iframe sandbox, chế độ riêng tư): khi đó tiến độ chỉ giữ trong phiên. */
function getStorage(): Storage | undefined {
  try {
    const storage = window.localStorage;
    storage.getItem(STORAGE_KEY);
    return storage;
  } catch {
    return undefined;
  }
}

const storage = getStorage();
let state: Progress = loadProgress(storage);
const listeners = new Set<() => void>();

function update(next: Progress): void {
  if (next === state) return;
  state = next;
  saveProgress(storage, state);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Hàm cố định (không tạo lại mỗi lần render) để dùng an toàn trong useEffect. */
const actions = {
  markOpened: (code: string, slug: string) => update(markOpened(state, code, slug)),
  setDone: (lessonId: string, value: boolean) => update(setDone(state, lessonId, value)),
};

export function useProgress() {
  const progress = useSyncExternalStore(subscribe, () => state);
  const done = useMemo(() => new Set(progress.done), [progress.done]);
  return { progress, done, ...actions };
}
