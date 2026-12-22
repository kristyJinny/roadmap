import { useRef, useState, type CSSProperties } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import type { Stage, StageStep } from '@/types/roadmap';
import { getStageById, stages } from '@/data/stages';
import { useProgress } from '@/features/progress/ProgressProvider';
import {
  getCurrentStep,
  getStageCompletion,
  getStageProgress,
  getStageStatus,
  getStepDone,
  isStepUnlocked,
} from '@/features/progress/selectors';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Stamp } from '@/components/ui/Stamp';
import { StepNav } from '@/components/stage/StepNav';
import { TheoryPanel } from '@/components/stage/TheoryPanel';
import { PracticePanel } from '@/components/stage/PracticePanel';
import { QuizPanel } from '@/components/stage/QuizPanel';
import { StampCelebration } from '@/components/stamp/StampCelebration';
import { cx, pad2 } from '@/lib/cx';
import { NotFoundPage } from './NotFoundPage';
import styles from './StagePage.module.css';

const STEP_KEYS: StageStep[] = ['theory', 'practice', 'quiz'];
const isStep = (v: string | null): v is StageStep => STEP_KEYS.includes(v as StageStep);

export function StagePage() {
  const { stageId } = useParams();
  const stage = getStageById(Number(stageId));
  if (!stage) return <NotFoundPage />;
  // key로 스테이지 변경 시 내부 상태(레슨 인덱스, 퀴즈 진행) 초기화
  return <StageView key={stage.id} stage={stage} />;
}

function StageView({ stage }: { stage: Stage }) {
  const { state, readLesson, toggleTask, submitQuiz } = useProgress();
  const [searchParams, setSearchParams] = useSearchParams();
  const [celebrate, setCelebrate] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const status = getStageStatus(state, stage);
  const progress = getStageProgress(state, stage.id);
  const done = getStepDone(state, stage);
  const nextStage = stages.find((s) => s.id === stage.id + 1);

  const stepParam = searchParams.get('step');
  const activeStep =
    isStep(stepParam) && isStepUnlocked(state, stage, stepParam) ? stepParam : getCurrentStep(state, stage);

  const goStep = (step: StageStep) => {
    setSearchParams({ step }, { replace: true });
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleQuizFinish = (score: number) => {
    submitQuiz(stage.id, score);
    setCelebrate(true);
  };

  if (status === 'locked') {
    return (
      <div className={cx('container', styles.locked)}>
        <title>{`잠긴 스테이지 · FE 도장깨기`}</title>
        <span className={styles.lockedIcon} aria-hidden="true">
          🔒
        </span>
        <h1 className={styles.lockedTitle}>
          STAGE {pad2(stage.id)} · {stage.title}
        </h1>
        <p>이전 스테이지의 도장을 먼저 획득해야 입장할 수 있어요.</p>
        <ButtonLink to={`/stage/${stage.id - 1}`}>STAGE {pad2(stage.id - 1)} 로 이동</ButtonLink>
      </div>
    );
  }

  return (
    <div className={cx('container', styles.page)} style={{ '--stage-color': stage.color } as CSSProperties}>
      <title>{`STAGE ${stage.id} ${stage.title} · FE 도장깨기`}</title>

      <Link to="/" className={styles.back}>
        ← 로드맵으로
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroMain}>
          <span className={styles.heroEmoji} aria-hidden="true">
            {stage.emoji}
          </span>
          <div className={styles.heroText}>
            <span className={styles.stageNo}>STAGE {pad2(stage.id)}</span>
            <h1 className={styles.title}>{stage.title}</h1>
            <p className={styles.subtitle}>{stage.subtitle}</p>
            <div className={styles.badges}>
              <Badge tone="primary">{stage.level}</Badge>
              <Badge icon="⏱">약 {stage.estimatedHours}시간</Badge>
              {status === 'cleared' && (
                <Badge tone="success" icon="✓">
                  클리어
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className={styles.heroSide}>
          <Stamp
            stageNo={stage.id}
            label={stage.stampLabel}
            emoji={stage.emoji}
            clearedAt={progress.clearedAt}
            size={96}
          />
          <ProgressBar
            className={styles.heroProgress}
            value={getStageCompletion(state, stage)}
            label="스테이지 진행률"
            color={stage.color}
            showValue
          />
        </div>
      </header>

      <StepNav
        active={activeStep}
        done={done}
        isUnlocked={(step) => isStepUnlocked(state, stage, step)}
        onChange={goStep}
      />

      <div ref={panelRef} className={styles.panelWrap}>
        {activeStep === 'theory' && (
          <TheoryPanel
            stage={stage}
            readLessons={progress.readLessons}
            onRead={(lessonId) => readLesson(stage.id, lessonId)}
            onComplete={() => goStep('practice')}
          />
        )}
        {activeStep === 'practice' && (
          <PracticePanel
            stage={stage}
            doneTasks={progress.doneTasks}
            onToggle={(taskId) => toggleTask(stage.id, taskId)}
            onComplete={() => goStep('quiz')}
          />
        )}
        {activeStep === 'quiz' && (
          <QuizPanel stage={stage} bestScore={progress.quizBest} onFinish={handleQuizFinish} />
        )}
      </div>

      {celebrate && progress.clearedAt && (
        <StampCelebration
          stage={stage}
          clearedAt={progress.clearedAt}
          nextStage={nextStage}
          onClose={() => setCelebrate(false)}
        />
      )}
    </div>
  );
}
