import { stages } from '@/data/stages';
import { useProgress } from '@/features/progress/ProgressProvider';
import { getStageCompletion, getStageProgress, getStageStatus } from '@/features/progress/selectors';
import { StageNode } from './StageNode';
import styles from './RoadmapMap.module.css';

export function RoadmapMap() {
  const { state } = useProgress();

  return (
    <div className={styles.map}>
      <span className={styles.flag} aria-hidden="true">
        🏁 START
      </span>
      <ol className={styles.list}>
        {stages.map((stage) => (
          <StageNode
            key={stage.id}
            stage={stage}
            status={getStageStatus(state, stage)}
            completion={getStageCompletion(state, stage)}
            clearedAt={getStageProgress(state, stage.id).clearedAt}
          />
        ))}
      </ol>
      <span className={styles.flag} aria-hidden="true">
        🏆 MASTER
      </span>
    </div>
  );
}
