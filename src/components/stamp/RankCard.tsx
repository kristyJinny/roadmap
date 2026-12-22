import type { CSSProperties } from 'react';
import { stages } from '@/data/stages';
import { useProgress } from '@/features/progress/ProgressProvider';
import { getClearedCount, getRank, getTotalXp } from '@/features/progress/selectors';
import { ProgressBar } from '@/components/ui/ProgressBar';
import styles from './RankCard.module.css';

/** 띠 등급 + XP + 도장 수 요약 카드 */
export function RankCard() {
  const { state } = useProgress();
  const cleared = getClearedCount(state);
  const xp = getTotalXp(state);
  const { current, next } = getRank(cleared);

  return (
    <div className={styles.card} style={{ '--belt': current.color } as CSSProperties}>
      <div className={styles.belt} aria-hidden="true">
        <span className={styles.knot} />
      </div>

      <div className={styles.body}>
        <p className={styles.label}>현재 등급</p>
        <p className={styles.rank}>
          {current.belt} <span>· {current.title}</span>
        </p>

        <dl className={styles.stats}>
          <div>
            <dt>도장</dt>
            <dd>
              {cleared}
              <small>/{stages.length}</small>
            </dd>
          </div>
          <div>
            <dt>XP</dt>
            <dd>{xp.toLocaleString()}</dd>
          </div>
        </dl>

        <ProgressBar value={(cleared / stages.length) * 100} label="전체 진행률" color="var(--color-stamp)" showValue />

        <p className={styles.next}>
          {next ? `${next.belt}까지 도장 ${next.min - cleared}개 남았어요` : '모든 수련을 마쳤습니다 🏆'}
        </p>
      </div>
    </div>
  );
}
