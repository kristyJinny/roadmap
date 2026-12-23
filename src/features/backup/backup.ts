import type { ProgressState, StageProgress } from '@/features/progress/progressReducer';
import { parseDayKey, toDayKey } from '@/lib/date';
import { CODE_STORAGE_PREFIX, PROGRESS_STORAGE_KEY } from '@/lib/storageKeys';
import type { PlaygroundFiles } from '@/types/roadmap';

const BACKUP_APP = 'fe-dojo';
const BACKUP_VERSION = 1;
const FILE_KEYS = ['html', 'css', 'js', 'react'] as const;

export interface Backup {
  app: typeof BACKUP_APP;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  progress: ProgressState;
  /** 미션 id → 작성한 코드 */
  code: Record<string, PlaygroundFiles>;
}

/** 사용자에게 그대로 보여 줄 수 있는 메시지를 담은 에러 */
export class BackupError extends Error {}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((item) => typeof item === 'string');

const isDateString = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));

const isDayKey = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && toDayKey(parseDayKey(v)) === v;

const isStageProgress = (v: unknown): v is StageProgress =>
  isRecord(v) &&
  isStringArray(v.readLessons) &&
  isStringArray(v.doneTasks) &&
  (v.quizBest === null || (typeof v.quizBest === 'number' && v.quizBest >= 0 && v.quizBest <= 100)) &&
  (v.clearedAt === null || isDateString(v.clearedAt));

const isProgress = (v: unknown): v is ProgressState =>
  isRecord(v) &&
  isRecord(v.stages) &&
  Object.entries(v.stages).every(([id, stage]) => /^\d+$/.test(id) && isStageProgress(stage)) &&
  isStringArray(v.activeDays) &&
  v.activeDays.every(isDayKey);

const isCodeFiles = (v: unknown): v is PlaygroundFiles =>
  isRecord(v) && FILE_KEYS.every((key) => v[key] === undefined || typeof v[key] === 'string');

const isCode = (v: unknown): v is Backup['code'] => isRecord(v) && Object.values(v).every(isCodeFiles);

const getCodeKeys = () => Object.keys(localStorage).filter((key) => key.startsWith(CODE_STORAGE_PREFIX));

export function createBackup(progress: ProgressState): Backup {
  const entries: [string, PlaygroundFiles][] = [];
  for (const key of getCodeKeys()) {
    try {
      const files: unknown = JSON.parse(localStorage.getItem(key) ?? '');
      if (isCodeFiles(files)) entries.push([key.slice(CODE_STORAGE_PREFIX.length), files]);
    } catch {
      /* 손상된 코드는 백업에서 제외 */
    }
  }
  return {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    progress,
    code: Object.fromEntries(entries),
  };
}

/** 백업 파일 내용을 검사합니다. 문제가 있으면 BackupError를 던집니다. */
export function parseBackup(text: string): Backup {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new BackupError('JSON 파일을 읽을 수 없어요. 파일이 손상되지 않았는지 확인해 주세요.');
  }
  if (!isRecord(data) || data.app !== BACKUP_APP) {
    throw new BackupError('FE 도장깨기 백업 파일이 아니에요.');
  }
  if (data.version !== BACKUP_VERSION) {
    throw new BackupError('지원하지 않는 버전의 백업 파일이에요.');
  }
  const { exportedAt, progress, code } = data;
  if (!isDateString(exportedAt) || !isProgress(progress) || !isCode(code)) {
    throw new BackupError('백업 파일의 내용이 올바르지 않아요.');
  }
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt, progress, code };
}

/** 저장된 진행 기록과 코드를 백업 내용으로 교체합니다. 도중에 실패하면 원래대로 되돌립니다. */
export function restoreBackup({ progress, code }: Backup) {
  const readKeys = () => [PROGRESS_STORAGE_KEY, ...getCodeKeys()];
  const previous = readKeys().map((key) => [key, localStorage.getItem(key)] as const);
  const clear = () => readKeys().forEach((key) => localStorage.removeItem(key));

  try {
    clear();
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    for (const [id, files] of Object.entries(code)) {
      localStorage.setItem(CODE_STORAGE_PREFIX + id, JSON.stringify(files));
    }
  } catch {
    clear();
    for (const [key, value] of previous) {
      if (value !== null) localStorage.setItem(key, value);
    }
    throw new BackupError('브라우저 저장 공간에 쓸 수 없어 기존 기록을 유지했어요.');
  }
}
