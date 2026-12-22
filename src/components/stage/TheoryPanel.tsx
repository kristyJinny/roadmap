import { useState } from 'react';
import type { Stage } from '@/types/roadmap';
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { cx } from '@/lib/cx';
import styles from './Panel.module.css';

interface TheoryPanelProps {
  stage: Stage;
  readLessons: string[];
  onRead: (lessonId: string) => void;
  onComplete: () => void;
}

export function TheoryPanel({ stage, readLessons, onRead, onComplete }: TheoryPanelProps) {
  const firstUnread = stage.lessons.findIndex((l) => !readLessons.includes(l.id));
  const [index, setIndex] = useState(firstUnread === -1 ? 0 : firstUnread);

  const lesson = stage.lessons[index];
  const isLast = index === stage.lessons.length - 1;
  const isRead = readLessons.includes(lesson.id);

  const handleNext = () => {
    onRead(lesson.id);
    if (isLast) onComplete();
    else setIndex(index + 1);
  };

  return (
    <section className={styles.panel} aria-labelledby="theory-title">
      <div className={styles.chips} role="tablist" aria-label="레슨 목록">
        {stage.lessons.map((l, i) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            className={cx(styles.chip, i === index && styles.chipActive)}
            onClick={() => setIndex(i)}
          >
            {readLessons.includes(l.id) ? '✓' : i + 1}
            <span className={styles.chipLabel}>{l.title}</span>
          </button>
        ))}
      </div>

      <article className={styles.lesson}>
        <header className={styles.lessonHead}>
          <span className={styles.eyebrow}>
            LESSON {index + 1} / {stage.lessons.length}
          </span>
          <h2 id="theory-title" className={styles.heading}>
            {lesson.title}
          </h2>
          <p className={styles.lead}>{lesson.summary}</p>
        </header>

        <div className={styles.prose}>
          {lesson.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {lesson.code && <CodeBlock {...lesson.code} />}

        <aside className={styles.keyPoints} aria-label="핵심 정리">
          <strong>📌 핵심 정리</strong>
          <ul>
            {lesson.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </aside>
      </article>

      <div className={styles.actions}>
        <Button variant="secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          ← 이전
        </Button>
        <Button onClick={handleNext}>
          {isLast ? '이론 완료! 실습하러 가기 →' : isRead ? '다음 레슨 →' : '이해했어요! 다음 →'}
        </Button>
      </div>
    </section>
  );
}
