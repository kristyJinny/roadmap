import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import type { Stage, StageStatus } from '@/types/roadmap';
import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Stamp } from '@/components/ui/Stamp';
import { pad2 } from '@/lib/cx';
import styles from './StageNode.module.css';

const STATUS_META: Record<StageStatus, { label: string; tone: BadgeTone; icon: string }> = {
  locked: { label: '잠김', tone: 'locked', icon: '🔒' },
  available: { label: '도전 가능', tone: 'primary', icon: '⚔️' },
  'in-progress': { label: '수련 중', tone: 'warning', icon: '🔥' },
  cleared: { label: '클리어', tone: 'success', icon: '✓' },
};

interface StageNodeProps {
  stage: Stage;
  status: StageStatus;
  completion: number;
  clearedAt: string | null;
}

export function StageNode({ stage, status, completion, clearedAt }: StageNodeProps) {
  const meta = STATUS_META[status];
  const locked = status === 'locked';

  const content = (
    <>
      <div className={styles.top}>
        <span className={styles.no}>STAGE {pad2(stage.id)}</span>
        <Badge tone={meta.tone} icon={meta.icon}>
          {meta.label}
        </Badge>
      </div>

      <div className={styles.titleRow}>
        <span className={styles.emoji} aria-hidden="true">
          {locked ? '🔒' : stage.emoji}
        </span>
        <div>
          <h3 className={styles.title}>{stage.title}</h3>
          <p className={styles.subtitle}>{stage.subtitle}</p>
        </div>
      </div>

      <ul className={styles.meta}>
        <li>📖 이론 {stage.lessons.length}</li>
        <li>🛠 실습 {stage.practices.length}</li>
        <li>❓ 퀴즈 {stage.quiz.length}</li>
        <li>⏱ {stage.estimatedHours}h</li>
      </ul>

      <ProgressBar value={completion} label={`${stage.title} 진행률`} color={stage.color} size="sm" showValue />

      {status === 'cleared' && (
        <Stamp
          className={styles.stamp}
          stageNo={stage.id}
          label={stage.stampLabel}
          emoji={stage.emoji}
          clearedAt={clearedAt}
          size={92}
        />
      )}
    </>
  );

  return (
    <li
      className={styles.item}
      data-status={status}
      style={{ '--stage-color': stage.color } as CSSProperties}
    >
      <span className={styles.dot} aria-hidden="true">
        {status === 'cleared' ? '✓' : stage.id}
      </span>

      {locked ? (
        <div className={styles.card} aria-disabled="true">
          {content}
        </div>
      ) : (
        <Link to={`/stage/${stage.id}`} className={styles.card}>
          {content}
        </Link>
      )}
    </li>
  );
}
