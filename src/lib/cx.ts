/** className 조합 유틸 (clsx 경량 버전) */
export function cx(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(' ');
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date(iso))
    .replace(/\s/g, '');
