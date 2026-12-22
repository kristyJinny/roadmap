import { lazy, Suspense, useState } from 'react';
import type { Stage } from '@/types/roadmap';
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { cx } from '@/lib/cx';
import styles from './Panel.module.css';

// CodeMirror는 무거우므로 에디터를 처음 열 때만 불러옵니다
const Playground = lazy(() => import('@/components/playground/Playground'));

interface PracticePanelProps {
  stage: Stage;
  doneTasks: string[];
  onToggle: (taskId: string) => void;
  onComplete: () => void;
}

export function PracticePanel({ stage, doneTasks, onToggle, onComplete }: PracticePanelProps) {
  const allDone = stage.practices.every((t) => doneTasks.includes(t.id));
  const [openEditors, setOpenEditors] = useState<string[]>([]);

  const toggleEditor = (taskId: string) =>
    setOpenEditors((prev) => (prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]));

  return (
    <section className={styles.panel} aria-labelledby="practice-title">
      <header className={styles.lessonHead}>
        <span className={styles.eyebrow}>MISSION</span>
        <h2 id="practice-title" className={styles.heading}>
          실습 미션 {doneTasks.length} / {stage.practices.length}
        </h2>
        <p className={styles.lead}>
          직접 만들어 보고, 완료한 미션에 체크하세요. 🧪 표시가 있는 미션은 브라우저에서 바로 코드를 실행할 수
          있어요. 모든 미션을 끝내면 퀴즈가 열립니다.
        </p>
      </header>

      <ol className={styles.missions}>
        {stage.practices.map((task, i) => {
          const done = doneTasks.includes(task.id);
          const editorOpen = openEditors.includes(task.id);
          const editorId = `editor-${task.id}`;

          return (
            <li key={task.id} className={cx(styles.mission, done && styles.missionDone)}>
              <div className={styles.missionHead}>
                <span className={styles.missionNo}>#{i + 1}</span>
                <h3 className={styles.missionTitle}>
                  {task.title}
                  {task.playground && (
                    <span className={styles.labIcon} title="코드 에디터 제공">
                      {' '}
                      🧪
                    </span>
                  )}
                </h3>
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

              {task.playground && (
                <>
                  <Button
                    size="sm"
                    variant={editorOpen ? 'ghost' : 'secondary'}
                    className={styles.editorToggle}
                    aria-expanded={editorOpen}
                    aria-controls={editorId}
                    onClick={() => toggleEditor(task.id)}
                  >
                    {editorOpen ? '▲ 에디터 닫기' : '🧪 에디터에서 실습하기'}
                  </Button>
                  {editorOpen && (
                    <div id={editorId}>
                      <Suspense fallback={<p className={styles.lead}>에디터를 불러오는 중…</p>}>
                        <Playground id={task.id} initial={task.playground} />
                      </Suspense>
                    </div>
                  )}
                </>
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
