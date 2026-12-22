import { createContext, use, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { progressReducer, type ProgressState } from './progressReducer';

const STORAGE_KEY = 'fe-dojo:progress:v1';

interface ProgressContextValue {
  state: ProgressState;
  readLesson: (stageId: number, lessonId: string) => void;
  toggleTask: (stageId: number, taskId: string) => void;
  submitQuiz: (stageId: number, score: number) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressState) : {};
  } catch {
    return {};
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(progressReducer, undefined, loadProgress);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      readLesson: (stageId, lessonId) => dispatch({ type: 'lesson/read', stageId, lessonId }),
      toggleTask: (stageId, taskId) => dispatch({ type: 'task/toggle', stageId, taskId }),
      submitQuiz: (stageId, score) => dispatch({ type: 'quiz/submit', stageId, score }),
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
