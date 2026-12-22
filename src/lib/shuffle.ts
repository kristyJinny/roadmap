/** Fisher–Yates 셔플 — 원본을 바꾸지 않고 새 배열 반환 */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** 0 ~ length-1 인덱스를 섞은 순열 */
export const shuffledIndexes = (length: number) => shuffle(Array.from({ length }, (_, i) => i));
