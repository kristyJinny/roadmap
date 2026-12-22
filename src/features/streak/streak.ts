import { addDays, parseDayKey, toDayKey } from '@/lib/date';

/** 연속 학습 배지 — longest(최장 기록) 기준으로 영구 획득 */
export const STREAK_BADGES = [
  { days: 3, emoji: '🔥', label: '작심삼일 돌파' },
  { days: 7, emoji: '⚡', label: '일주일 개근' },
  { days: 14, emoji: '💎', label: '2주 연속 수련' },
  { days: 30, emoji: '👑', label: '한 달 개근' },
] as const;

export type StreakBadge = (typeof STREAK_BADGES)[number];

/**
 * 현재 연속 학습일
 * 오늘 아직 공부하지 않았어도 어제까지 이어졌다면 연속 기록은 유지됩니다.
 */
export function getCurrentStreak(activeDays: string[], today = new Date()) {
  const days = new Set(activeDays);
  let cursor = today;
  if (!days.has(toDayKey(cursor))) cursor = addDays(cursor, -1);

  let count = 0;
  while (days.has(toDayKey(cursor))) {
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export function getLongestStreak(activeDays: string[]) {
  const sorted = [...new Set(activeDays)].sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;

  for (const key of sorted) {
    run = prev && toDayKey(addDays(parseDayKey(prev), 1)) === key ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = key;
  }
  return longest;
}

export const hasStudiedToday = (activeDays: string[], today = new Date()) =>
  activeDays.includes(toDayKey(today));

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

/** 최근 N일 (오래된 날 → 오늘) */
export function getRecentDays(activeDays: string[], count = 7, today = new Date()) {
  const days = new Set(activeDays);
  return Array.from({ length: count }, (_, i) => {
    const date = addDays(today, i - (count - 1));
    const key = toDayKey(date);
    return {
      key,
      weekday: WEEKDAYS[date.getDay()],
      active: days.has(key),
      isToday: i === count - 1,
    };
  });
}

export function getNextBadge(longest: number): StreakBadge | null {
  return STREAK_BADGES.find((b) => longest < b.days) ?? null;
}
