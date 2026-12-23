import { createContext, use, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { initialProgress, progressReducer, type ProgressState } from './progressReducer';
import { LEGACY_PROGRESS_STORAGE_KEY, PROGRESS_STORAGE_KEY } from '@/lib/storageKeys';

interface ProgressContextValue {
  state: ProgressState;
  readLesson: (stageId: number, lessonId: string) => void;
  toggleTask: (stageId: number, taskId: string) => void;
  submitQuiz: (stageId: number, score: number) => void;
  replaceProgress: (progress: ProgressState) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      return { stages: parsed.stages ?? {}, activeDays: parsed.activeDays ?? [] };
    }
    // v1(스테이지 맵만 저장) → v2 마이그레이션
    const legacy = localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY);
    if (legacy) {
      localStorage.removeItem(LEGACY_PROGRESS_STORAGE_KEY);
      return { stages: JSON.parse(legacy) as ProgressState['stages'], activeDays: [] };
    }
  } catch {
    /* 손상된 데이터는 무시하고 새로 시작 */
  }
  return initialProgress;
}

const now = () => new Date().toISOString();

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(progressReducer, undefined, loadProgress);

  useEffect(() => {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      readLesson: (stageId, lessonId) => dispatch({ type: 'lesson/read', stageId, lessonId, at: now() }),
      toggleTask: (stageId, taskId) => dispatch({ type: 'task/toggle', stageId, taskId, at: now() }),
      submitQuiz: (stageId, score) => dispatch({ type: 'quiz/submit', stageId, score, at: now() }),
      replaceProgress: (progress) => dispatch({ type: 'progress/replace', progress }),
      resetProgress: () => dispatch({ type: 'progress/reset' }),
    }),
    [state],
  );

  // React 19: Provider 없이 Context 자체를 렌더링
  return <ProgressContext value={value}>{children}</ProgressContext>;
}

export function useProgress() {
  // React 19: use()로 Context 읽기
  const ctx = use(ProgressContext);
  if (!ctx) throw new Error('useProgress는 <ProgressProvider> 안에서 사용해야 합니다.');
  return ctx;
}
