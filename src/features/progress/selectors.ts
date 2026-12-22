import type { Stage, StageStatus, StageStep } from '@/types/roadmap';
import {
  createEmptyStageProgress,
  PASS_SCORE,
  type ProgressState,
  type StageProgress,
} from './progressReducer';

export const getStageProgress = (state: ProgressState, stageId: number): StageProgress =>
  state.stages[stageId] ?? createEmptyStageProgress();

export const isStageCleared = (state: ProgressState, stageId: number) =>
  Boolean(state.stages[stageId]?.clearedAt);

export function getStageStatus(state: ProgressState, stage: Stage): StageStatus {
  const progress = getStageProgress(state, stage.id);
  if (progress.clearedAt) return 'cleared';

  const unlocked = stage.id === 1 || isStageCleared(state, stage.id - 1);
  if (!unlocked) return 'locked';

  const started =
    progress.readLessons.length > 0 || progress.doneTasks.length > 0 || progress.quizBest !== null;
  return started ? 'in-progress' : 'available';
}

/** 스텝별 완료 여부 */
export function getStepDone(state: ProgressState, stage: Stage): Record<StageStep, boolean> {
  const p = getStageProgress(state, stage.id);
  return {
    theory: stage.lessons.every((l) => p.readLessons.includes(l.id)),
    practice: stage.practices.every((t) => p.doneTasks.includes(t.id)),
    quiz: (p.quizBest ?? 0) >= PASS_SCORE,
  };
}

/** 지금 진행해야 할 스텝 */
export function getCurrentStep(state: ProgressState, stage: Stage): StageStep {
  const done = getStepDone(state, stage);
  if (!done.theory) return 'theory';
  if (!done.practice) return 'practice';
  return 'quiz';
}

/** 스텝 잠금 여부 — 이론 → 실습 → 퀴즈 순서로 해금 */
export function isStepUnlocked(state: ProgressState, stage: Stage, step: StageStep) {
  const done = getStepDone(state, stage);
  if (step === 'theory') return true;
  if (step === 'practice') return done.theory;
  return done.theory && done.practice;
}

/** 0 ~ 100 */
export function getStageCompletion(state: ProgressState, stage: Stage) {
  const p = getStageProgress(state, stage.id);
  const total = stage.lessons.length + stage.practices.length + 1;
  const done =
    p.readLessons.length + p.doneTasks.length + ((p.quizBest ?? 0) >= PASS_SCORE ? 1 : 0);
  return Math.round((done / total) * 100);
}

export const XP = { lesson: 10, task: 20, clear: 100 } as const;

export function getTotalXp(state: ProgressState) {
  return Object.values(state.stages).reduce(
    (sum, p) =>
      sum +
      p.readLessons.length * XP.lesson +
      p.doneTasks.length * XP.task +
      (p.quizBest ?? 0) +
      (p.clearedAt ? XP.clear : 0),
    0,
  );
}

export const getClearedCount = (state: ProgressState) =>
  Object.values(state.stages).filter((p) => p.clearedAt).length;

/** 도장 컨셉: 띠 등급 */
export const RANKS = [
  { min: 0, belt: '흰 띠', title: '입문 수련생', color: '#d6d0c4' },
  { min: 1, belt: '노란 띠', title: '마크업 수련생', color: '#f2c200' },
  { min: 3, belt: '초록 띠', title: '스크립트 수련생', color: '#2b9a66' },
  { min: 5, belt: '파란 띠', title: '리액트 수련생', color: '#1c7ed6' },
  { min: 6, belt: '보라 띠', title: '고급 수련생', color: '#7048e8' },
  { min: 7, belt: '검은 띠', title: '프론트엔드 마스터', color: '#212529' },
] as const;

export type Rank = (typeof RANKS)[number];

export function getRank(clearedCount: number): { current: Rank; next: Rank | null } {
  const index = RANKS.findLastIndex((r) => clearedCount >= r.min);
  return { current: RANKS[index], next: RANKS[index + 1] ?? null };
}
