import type { Stage } from '@/types/roadmap';
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { cx } from '@/lib/cx';
import styles from './Panel.module.css';

interface PracticePanelProps {
  stage: Stage;
  doneTasks: string[];
  onToggle: (taskId: string) => void;
  onComplete: () => void;
}

export function PracticePanel({ stage, doneTasks, onToggle, onComplete }: PracticePanelProps) {
  const allDone = stage.practices.every((t) => doneTasks.includes(t.id));

  return (
    <section className={styles.panel} aria-labelledby="practice-title">
      <header className={styles.lessonHead}>
        <span className={styles.eyebrow}>MISSION</span>
        <h2 id="practice-title" className={styles.heading}>
          실습 미션 {doneTasks.length} / {stage.practices.length}
        </h2>
        <p className={styles.lead}>직접 만들어 보고, 완료한 미션에 체크하세요. 모든 미션을 끝내면 퀴즈가 열립니다.</p>
      </header>

      <ol className={styles.missions}>
        {stage.practices.map((task, i) => {
          const done = doneTasks.includes(task.id);
          return (
            <li key={task.id} className={cx(styles.mission, done && styles.missionDone)}>
              <div className={styles.missionHead}>
                <span className={styles.missionNo}>#{i + 1}</span>
                <h3 className={styles.missionTitle}>{task.title}</h3>
                <span className={styles.difficulty} aria-label={`난이도 ${task.difficulty} / 3`}>
                  {'★'.repeat(task.difficulty)}
                  <span className={styles.dim}>{'★'.repeat(3 - task.difficulty)}</span>
                </span>
              </div>

              <p>{task.description}</p>

              {task.starterCode && <CodeBlock {...task.starterCode} />}

              {task.hint && (
                <details className={styles.hint}>
                  <summary>💡 힌트 보기</summary>
                  <p>{task.hint}</p>
                </details>
              )}

              <label className={styles.check}>
                <input type="checkbox" checked={done} onChange={() => onToggle(task.id)} />
                <span>{done ? '미션 완료!' : '미션 완료 체크'}</span>
              </label>
            </li>
          );
        })}
      </ol>

      <div className={styles.actions}>
        <span />
        <Button disabled={!allDone} onClick={onComplete}>
          {allDone ? '퀴즈 도전하기 ⚔️' : '미션을 모두 완료하세요'}
        </Button>
      </div>
    </section>
  );
}
