import { toDayKey } from '@/lib/date';

export const PASS_SCORE = 70;

export interface StageProgress {
  readLessons: string[];
  doneTasks: string[];
  /** 0 ~ 100 */
  quizBest: number | null;
  /** ISO 문자열. 값이 있으면 도장 획득 */
  clearedAt: string | null;
}

export interface ProgressState {
  stages: Record<number, StageProgress>;
  /** 학습한 날짜(YYYY-MM-DD, 로컬 기준) — 연속 학습일 계산용 */
  activeDays: string[];
}

/** at: 액션 발생 시각(ISO). 리듀서를 순수하게 유지하려고 바깥에서 주입합니다. */
export type ProgressAction =
  | { type: 'lesson/read'; stageId: number; lessonId: string; at: string }
  | { type: 'task/toggle'; stageId: number; taskId: string; at: string }
  | { type: 'quiz/submit'; stageId: number; score: number; at: string }
  | { type: 'progress/replace'; progress: ProgressState }
  | { type: 'progress/reset' };

export const initialProgress: ProgressState = { stages: {}, activeDays: [] };

export const createEmptyStageProgress = (): StageProgress => ({
  readLessons: [],
  doneTasks: [],
  quizBest: null,
  clearedAt: null,
});

const updateStage = (
  state: ProgressState,
  stageId: number,
  at: string,
  updater: (prev: StageProgress) => StageProgress,
): ProgressState => {
  const day = toDayKey(new Date(at));
  return {
    stages: {
      ...state.stages,
      [stageId]: updater(state.stages[stageId] ?? createEmptyStageProgress()),
    },
    activeDays: state.activeDays.includes(day) ? state.activeDays : [...state.activeDays, day],
  };
};

export function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'lesson/read':
      return updateStage(state, action.stageId, action.at, (prev) =>
        prev.readLessons.includes(action.lessonId)
          ? prev
          : { ...prev, readLessons: [...prev.readLessons, action.lessonId] },
      );

    case 'task/toggle':
      return updateStage(state, action.stageId, action.at, (prev) => ({
        ...prev,
        doneTasks: prev.doneTasks.includes(action.taskId)
          ? prev.doneTasks.filter((id) => id !== action.taskId)
          : [...prev.doneTasks, action.taskId],
      }));

    case 'quiz/submit':
      return updateStage(state, action.stageId, action.at, (prev) => ({
        ...prev,
        quizBest: Math.max(prev.quizBest ?? 0, action.score),
        clearedAt: prev.clearedAt ?? (action.score >= PASS_SCORE ? action.at : null),
      }));

    case 'progress/replace':
      return action.progress;

    case 'progress/reset':
      return initialProgress;

    default:
      return state;
  }
}
