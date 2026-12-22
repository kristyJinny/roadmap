import type { CSSProperties } from 'react';
import { cx } from '@/lib/cx';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  /** 0 ~ 100 */
  value: number;
  label: string;
  color?: string;
  size?: 'sm' | 'md';
  showValue?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  label,
  color = 'var(--color-primary-500)',
  size = 'md',
  showValue = false,
  className,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cx(styles.wrap, className)}>
      <div
        className={cx(styles.track, styles[size])}
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        style={{ '--bar-color': color } as CSSProperties}
      >
        <div className={styles.fill} style={{ width: `${clamped}%` }} />
      </div>
      {showValue && <span className={styles.value}>{clamped}%</span>}
    </div>
  );
}
