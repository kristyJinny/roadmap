import { useEffect, useRef, type CSSProperties } from 'react';
import type { Stage } from '@/types/roadmap';
import { Stamp } from '@/components/ui/Stamp';
import { ButtonLink } from '@/components/ui/Button';
import { pad2 } from '@/lib/cx';
import styles from './StampCelebration.module.css';

const CONFETTI_COLORS = ['#d9363e', '#5b5bd6', '#e0a800', '#0ca678', '#1c7ed6', '#e8590c'];

interface StampCelebrationProps {
  stage: Stage;
  clearedAt: string;
  nextStage?: Stage;
  onClose: () => void;
}

export function StampCelebration({ stage, clearedAt, nextStage, onClose }: StampCelebrationProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog ref={dialogRef} className={styles.dialog} onClose={onClose} aria-labelledby="celebrate-title">
      <div className={styles.confetti} aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <i
            key={i}
            style={
              {
                '--x': `${(i * 37) % 100}%`,
                '--delay': `${(i % 7) * 70}ms`,
                '--color': CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                '--rotate': `${(i * 53) % 360}deg`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className={styles.paper}>
        <span className={styles.eyebrow}>STAGE {pad2(stage.id)} CLEAR</span>
        <Stamp
          stageNo={stage.id}
          label={stage.stampLabel}
          emoji={stage.emoji}
          clearedAt={clearedAt}
          size={180}
          animate
        />
        <h2 id="celebrate-title" className={styles.title}>
          「{stage.title}」 도장 획득!
        </h2>
        <p className={styles.desc}>
          {nextStage ? `다음 수련: ${nextStage.emoji} ${nextStage.title}` : '모든 도장을 모았습니다. 당신은 프론트엔드 마스터! 🥋'}
        </p>

        <div className={styles.actions}>
          <ButtonLink to="/stamps" variant="secondary" onClick={onClose}>
            도장 수첩 보기
          </ButtonLink>
          {nextStage ? (
            <ButtonLink to={`/stage/${nextStage.id}`} onClick={onClose}>
              다음 스테이지 →
            </ButtonLink>
          ) : (
            <ButtonLink to="/" onClick={onClose}>
              로드맵으로
            </ButtonLink>
          )}
        </div>
      </div>
    </dialog>
  );
}
