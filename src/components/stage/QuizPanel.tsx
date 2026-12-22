import { useReducer } from 'react';
import type { Stage } from '@/types/roadmap';
import { PASS_SCORE } from '@/features/progress/progressReducer';
import { Button } from '@/components/ui/Button';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { cx } from '@/lib/cx';
import { shuffledIndexes } from '@/lib/shuffle';
import styles from './Panel.module.css';

/* ---------- 퀴즈 진행 상태 머신 ---------- */
interface QuizState {
  index: number;
  selected: number | null;
  revealed: boolean;
  correct: number;
  finished: boolean;
  /** 문항별 보기 표시 순서 (원본 인덱스 배열) */
  orders: number[][];
}

type QuizAction =
  | { type: 'select'; option: number }
  | { type: 'reveal'; isCorrect: boolean }
  | { type: 'next'; total: number }
  | { type: 'restart'; orders: number[][] };

const createQuizState = (orders: number[][]): QuizState => ({
  index: 0,
  selected: null,
  revealed: false,
  correct: 0,
  finished: false,
  orders,
});

/** 도전할 때마다 보기 순서를 새로 섞습니다 */
const shuffleOrders = (stage: Stage) => stage.quiz.map((q) => shuffledIndexes(q.options.length));

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'select':
      return state.revealed ? state : { ...state, selected: action.option };
    case 'reveal':
      return { ...state, revealed: true, correct: state.correct + (action.isCorrect ? 1 : 0) };
    case 'next':
      return state.index + 1 >= action.total
        ? { ...state, finished: true }
        : { ...state, index: state.index + 1, selected: null, revealed: false };
    case 'restart':
      return createQuizState(action.orders);
  }
}

interface QuizPanelProps {
  stage: Stage;
  bestScore: number | null;
  onFinish: (score: number) => void;
}

export function QuizPanel({ stage, bestScore, onFinish }: QuizPanelProps) {
  const [quiz, dispatch] = useReducer(quizReducer, stage, (s) => createQuizState(shuffleOrders(s)));
  const total = stage.quiz.length;
  const q = stage.quiz[quiz.index];
  const score = Math.round((quiz.correct / total) * 100);

  if (quiz.finished) {
    const passed = score >= PASS_SCORE;
    return (
      <section className={cx(styles.panel, styles.result)} aria-live="polite">
        <span className={styles.resultEmoji} aria-hidden="true">
          {passed ? '🎉' : '💪'}
        </span>
        <h2 className={styles.heading}>{passed ? '퀴즈 통과!' : '아쉬워요, 다시 도전!'}</h2>
        <p className={styles.score}>
          <strong>{score}</strong>점 <span>({quiz.correct} / {total})</span>
        </p>
        <p className={styles.lead}>
          {passed
            ? '도장을 받을 자격이 생겼습니다.'
            : `${PASS_SCORE}점 이상이면 도장을 받을 수 있어요. 이론을 복습하고 다시 도전해 보세요.`}
        </p>
        <div className={styles.actions}>
          <Button variant="secondary" onClick={() => dispatch({ type: 'restart', orders: shuffleOrders(stage) })}>
            다시 풀기
          </Button>
          {passed && (
            <Button variant="stamp" size="lg" onClick={() => onFinish(score)}>
              🔴 도장 받기
            </Button>
          )}
        </div>
      </section>
    );
  }

  const isCorrect = quiz.selected === q.answer;

  return (
    <section className={styles.panel} aria-labelledby="quiz-title">
      <header className={styles.quizHead}>
        <span className={styles.eyebrow}>
          QUIZ {quiz.index + 1} / {total}
        </span>
        {bestScore !== null && <span className={styles.best}>최고 점수 {bestScore}점</span>}
      </header>
      <ProgressBar value={((quiz.index + (quiz.revealed ? 1 : 0)) / total) * 100} label="퀴즈 진행률" color={stage.color} size="sm" />

      <h2 id="quiz-title" className={styles.question}>
        Q. {q.question}
      </h2>

      {q.code && <CodeBlock {...q.code} />}

      <ul className={styles.options} role="radiogroup" aria-labelledby="quiz-title">
        {quiz.orders[quiz.index].map((i, position) => {
          const option = q.options[i];
          const state = quiz.revealed
            ? i === q.answer
              ? styles.optionCorrect
              : i === quiz.selected
                ? styles.optionWrong
                : undefined
            : i === quiz.selected
              ? styles.optionSelected
              : undefined;

          return (
            <li key={option}>
              <button
                type="button"
                role="radio"
                aria-checked={quiz.selected === i}
                className={cx(styles.option, state)}
                disabled={quiz.revealed}
                onClick={() => dispatch({ type: 'select', option: i })}
              >
                <span className={styles.optionKey}>{String.fromCharCode(65 + position)}</span>
                <span>{option}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {quiz.revealed && (
        <div className={cx(styles.feedback, isCorrect ? styles.feedbackOk : styles.feedbackNo)} role="status">
          <strong>{isCorrect ? '⭕ 정답!' : '❌ 오답'}</strong>
          <p>{q.explanation}</p>
        </div>
      )}

      <div className={styles.actions}>
        <span />
        {quiz.revealed ? (
          <Button onClick={() => dispatch({ type: 'next', total })}>
            {quiz.index + 1 === total ? '결과 보기 🏁' : '다음 문제 →'}
          </Button>
        ) : (
          <Button disabled={quiz.selected === null} onClick={() => dispatch({ type: 'reveal', isCorrect })}>
            정답 확인
          </Button>
        )}
      </div>
    </section>
  );
}
