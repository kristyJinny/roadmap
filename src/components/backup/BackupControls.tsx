import { useRef, useState, type ChangeEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { BackupError, createBackup, parseBackup, restoreBackup } from '@/features/backup/backup';
import { useProgress } from '@/features/progress/ProgressProvider';
import { formatDate } from '@/lib/cx';
import { toDayKey } from '@/lib/date';
import styles from './BackupControls.module.css';

/** 진행 기록과 실습 코드를 JSON 파일로 내보내고 가져옵니다. */
export function BackupControls() {
  const { state, replaceProgress } = useProgress();
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null);

  const handleExport = () => {
    const json = JSON.stringify(createBackup(state), null, 2);
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `fe-dojo-backup-${toDayKey(new Date())}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage({ text: '백업 파일을 만들었어요.' });
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setMessage(null);

    try {
      const backup = parseBackup(await file.text());
      const ok = window.confirm(
        `${formatDate(backup.exportedAt)}에 내보낸 백업을 가져올까요?\n현재 진행 기록과 작성한 실습 코드를 모두 덮어씁니다.`,
      );
      if (!ok) return;
      restoreBackup(backup);
      replaceProgress(backup.progress);
      setMessage({ text: '백업을 가져왔어요.' });
    } catch (err) {
      setMessage({ text: err instanceof BackupError ? err.message : '파일을 가져오지 못했어요.', error: true });
    } finally {
      input.value = ''; // 같은 파일을 다시 선택해도 change 이벤트가 발생하도록
    }
  };

  return (
    <div className={styles.root}>
      <div className={styles.actions}>
        <Button variant="secondary" size="sm" onClick={handleExport}>
          내보내기
        </Button>
        <Button variant="secondary" size="sm" onClick={() => inputRef.current?.click()}>
          가져오기
        </Button>
        <input ref={inputRef} type="file" accept=".json,application/json" hidden onChange={handleImport} />
      </div>
      <p className={styles.help}>진행 기록과 실습 코드를 JSON 파일로 백업해요.</p>
      <p role="status" className={message?.error ? styles.error : styles.message}>
        {message?.text}
      </p>
    </div>
  );
}
