import type { StageStep } from '@/types/roadmap';
import { cx } from '@/lib/cx';
import styles from './StepNav.module.css';

export const STEPS: { key: StageStep; label: string; icon: string }[] = [
  { key: 'theory', label: '이론', icon: '📖' },
  { key: 'practice', label: '실습', icon: '🛠' },
  { key: 'quiz', label: '퀴즈', icon: '❓' },
];

interface StepNavProps {
  active: StageStep;
  done: Record<StageStep, boolean>;
  isUnlocked: (step: StageStep) => boolean;
  onChange: (step: StageStep) => void;
}

export function StepNav({ active, done, isUnlocked, onChange }: StepNavProps) {
  return (
    <nav aria-label="학습 단계">
      <ol className={styles.steps}>
        {STEPS.map((step, i) => {
          const unlocked = isUnlocked(step.key);
          const isActive = active === step.key;
          return (
            <li key={step.key} className={styles.item}>
              <button
                type="button"
                className={cx(
                  styles.step,
                  isActive && styles.active,
                  done[step.key] && styles.done,
                )}
                disabled={!unlocked}
                aria-current={isActive ? 'step' : undefined}
                onClick={() => onChange(step.key)}
              >
                <span className={styles.badge} aria-hidden="true">
                  {done[step.key] ? '✓' : unlocked ? step.icon : '🔒'}
                </span>
                <span className={styles.text}>
                  <span className={styles.no}>STEP {i + 1}</span>
                  <span className={styles.label}>{step.label}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
