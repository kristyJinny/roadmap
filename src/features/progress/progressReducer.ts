export const PASS_SCORE = 70;

export interface StageProgress {
  readLessons: string[];
  doneTasks: string[];
  /** 0 ~ 100 */
  quizBest: number | null;
  /** ISO 문자열. 값이 있으면 도장 획득 */
  clearedAt: string | null;
}

export type ProgressState = Record<number, StageProgress>;

export type ProgressAction =
  | { type: 'lesson/read'; stageId: number; lessonId: string }
  | { type: 'task/toggle'; stageId: number; taskId: string }
  | { type: 'quiz/submit'; stageId: number; score: number }
  | { type: 'progress/reset' };

export const createEmptyStageProgress = (): StageProgress => ({
  readLessons: [],
  doneTasks: [],
  quizBest: null,
  clearedAt: null,
});

const updateStage = (
  state: ProgressState,
  stageId: number,
  updater: (prev: StageProgress) => StageProgress,
): ProgressState => ({
  ...state,
  [stageId]: updater(state[stageId] ?? createEmptyStageProgress()),
});

export function progressReducer(state: ProgressState, action: ProgressAction): ProgressState {
  switch (action.type) {
    case 'lesson/read':
      return updateStage(state, action.stageId, (prev) =>
        prev.readLessons.includes(action.lessonId)
          ? prev
          : { ...prev, readLessons: [...prev.readLessons, action.lessonId] },
      );

    case 'task/toggle':
      return updateStage(state, action.stageId, (prev) => ({
        ...prev,
        doneTasks: prev.doneTasks.includes(action.taskId)
          ? prev.doneTasks.filter((id) => id !== action.taskId)
          : [...prev.doneTasks, action.taskId],
      }));

    case 'quiz/submit':
      return updateStage(state, action.stageId, (prev) => ({
        ...prev,
        quizBest: Math.max(prev.quizBest ?? 0, action.score),
        clearedAt:
          prev.clearedAt ?? (action.score >= PASS_SCORE ? new Date().toISOString() : null),
      }));

    case 'progress/reset':
      return {};

    default:
      return state;
  }
}
