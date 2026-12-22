import { pad2 } from './cx';

/** 로컬 시간 기준 YYYY-MM-DD */
export const toDayKey = (date: Date) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

/** YYYY-MM-DD → 로컬 정오 Date (서머타임 경계 오차 방지) */
export const parseDayKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};

export const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};
