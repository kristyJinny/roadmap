import { stages } from '@/data/stages';
import { useProgress } from '@/features/progress/ProgressProvider';
import { getStageStatus } from '@/features/progress/selectors';
import { ButtonLink } from '@/components/ui/Button';
import { RoadmapMap } from '@/components/roadmap/RoadmapMap';
import { RankCard } from '@/components/stamp/RankCard';
import { StreakCard } from '@/components/streak/StreakCard';
import { cx } from '@/lib/cx';
import styles from './HomePage.module.css';

export function HomePage() {
  const { state } = useProgress();
  const nextStage = stages.find((s) => getStageStatus(state, s) !== 'cleared');
  const started = Object.keys(state.stages).length > 0;

  return (
    <>
      <title>FE 도장깨기 · 프론트엔드 로드맵</title>

      <section className={cx('container', styles.hero)}>
        <div className={styles.heroText}>
          <span className={styles.eyebrow}>🥋 FRONTEND DOJO · 7 STAGES</span>
          <h1 className={styles.title}>
            7개의 도장을 모아
            <br />
            <mark>프론트엔드 마스터</mark>가 되어보세요
          </h1>
          <p className={styles.desc}>
            HTML부터 React 19, 그리고 실무 배포까지. 각 스테이지에서 <b>이론 → 실습 → 퀴즈</b>를
            통과하면 도장을 찍어드려요.
          </p>
          <div className={styles.ctas}>
            {nextStage ? (
              <ButtonLink to={`/stage/${nextStage.id}`} size="lg">
                {started ? `이어서 수련하기 · STAGE ${nextStage.id}` : '첫 번째 도장 깨러 가기'} →
              </ButtonLink>
            ) : (
              <ButtonLink to="/stamps" size="lg" variant="stamp">
                🏆 완성된 도장 수첩 보기
              </ButtonLink>
            )}
            <ButtonLink to="/stamps" size="lg" variant="secondary">
              도장 수첩
            </ButtonLink>
          </div>
        </div>

        <div className={styles.heroSide}>
          <RankCard />
          <StreakCard />
        </div>
      </section>

      <section className={cx('container', styles.roadmap)} aria-labelledby="roadmap-title">
        <header className={styles.sectionHead}>
          <h2 id="roadmap-title" className={styles.sectionTitle}>
            수련 로드맵
          </h2>
          <p className={styles.sectionDesc}>이전 스테이지를 클리어하면 다음 스테이지가 열립니다.</p>
        </header>
        <RoadmapMap />
      </section>
    </>
  );
}
