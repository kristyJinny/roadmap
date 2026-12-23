import { Link } from 'react-router';
import { stages } from '@/data/stages';
import { useProgress } from '@/features/progress/ProgressProvider';
import { getStageProgress, getStageStatus } from '@/features/progress/selectors';
import { Stamp } from '@/components/ui/Stamp';
import { Button } from '@/components/ui/Button';
import { BackupControls } from '@/components/backup/BackupControls';
import { RankCard } from '@/components/stamp/RankCard';
import { StreakCard } from '@/components/streak/StreakCard';
import { cx, formatDate, pad2 } from '@/lib/cx';
import styles from './StampsPage.module.css';

export function StampsPage() {
  const { state, resetProgress } = useProgress();

  const handleReset = () => {
    if (window.confirm('모든 진행 기록과 도장이 초기화됩니다. 계속할까요?')) resetProgress();
  };

  return (
    <div className={cx('container', styles.page)}>
      <title>도장 수첩 · FE 도장깨기</title>

      <header className={styles.head}>
        <h1 className={styles.title}>📕 나의 도장 수첩</h1>
        <p className={styles.desc}>스테이지를 클리어할 때마다 도장이 하나씩 찍혀요.</p>
      </header>

      <div className={styles.layout}>
        <aside className={styles.side}>
          <RankCard />
          <StreakCard showBadges />
          <BackupControls />
          <Button variant="ghost" size="sm" onClick={handleReset}>
            ↺ 진행 기록 초기화
          </Button>
        </aside>

        <section className={styles.book} aria-label="도장 목록">
          <ol className={styles.grid}>
            {stages.map((stage) => {
              const { clearedAt } = getStageProgress(state, stage.id);
              const locked = getStageStatus(state, stage) === 'locked';
              return (
                <li key={stage.id} className={styles.slot}>
                  <Stamp
                    stageNo={stage.id}
                    label={stage.stampLabel}
                    emoji={stage.emoji}
                    clearedAt={clearedAt}
                    size={112}
                  />
                  <div className={styles.slotText}>
                    <span className={styles.slotNo}>STAGE {pad2(stage.id)}</span>
                    {locked ? (
                      <span className={styles.slotTitle}>{stage.title}</span>
                    ) : (
                      <Link to={`/stage/${stage.id}`} className={styles.slotTitle}>
                        {stage.title}
                      </Link>
                    )}
                    <span className={styles.slotDate}>
                      {clearedAt ? `${formatDate(clearedAt)} 획득` : locked ? '🔒 잠김' : '도전 가능'}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      </div>
    </div>
  );
}
