import { useProgress } from '@/features/progress/ProgressProvider';
import {
  getCurrentStreak,
  getLongestStreak,
  getNextBadge,
  getRecentDays,
  hasStudiedToday,
  STREAK_BADGES,
} from '@/features/streak/streak';
import { cx } from '@/lib/cx';
import styles from './StreakCard.module.css';

interface StreakCardProps {
  /** 배지 목록까지 보여줄지 (도장 수첩 페이지용) */
  showBadges?: boolean;
}

export function StreakCard({ showBadges = false }: StreakCardProps) {
  const { state } = useProgress();
  const current = getCurrentStreak(state.activeDays);
  const longest = getLongestStreak(state.activeDays);
  const studiedToday = hasStudiedToday(state.activeDays);
  const recent = getRecentDays(state.activeDays, 7);
  const next = getNextBadge(longest);

  return (
    <section className={styles.card} aria-labelledby="streak-title">
      <div className={styles.top}>
        <span className={cx(styles.flame, current > 0 && styles.flameOn)} aria-hidden="true">
          🔥
        </span>
        <div>
          <h2 id="streak-title" className={styles.label}>
            연속 학습
          </h2>
          <p className={styles.count}>
            <strong>{current}</strong>일째
          </p>
        </div>
        <p className={styles.longest}>
          최장 <strong>{longest}</strong>일
        </p>
      </div>

      <ol className={styles.week} aria-label="최근 7일 학습 기록">
        {recent.map((day) => (
          <li
            key={day.key}
            className={cx(styles.day, day.active && styles.dayActive, day.isToday && styles.today)}
            aria-label={`${day.key} ${day.active ? '학습함' : '학습 안 함'}`}
          >
            <span className={styles.dot} aria-hidden="true">
              {day.active ? '✓' : ''}
            </span>
            <span className={styles.weekday}>{day.isToday ? '오늘' : day.weekday}</span>
          </li>
        ))}
      </ol>

      <p className={styles.message}>
        {studiedToday
          ? '오늘 수련 완료! 내일도 이어가요 💪'
          : current > 0
            ? '오늘 한 레슨만 읽어도 연속 기록이 이어져요!'
            : '레슨 하나로 연속 학습을 시작해 보세요.'}
      </p>

      {showBadges && (
        <div className={styles.badgeArea}>
          <h3 className={styles.badgeTitle}>연속 학습 배지</h3>
          <ul className={styles.badges}>
            {STREAK_BADGES.map((badge) => {
              const earned = longest >= badge.days;
              return (
                <li key={badge.days} className={cx(styles.badge, earned && styles.badgeEarned)}>
                  <span className={styles.badgeIcon} aria-hidden="true">
                    {earned ? badge.emoji : '🔒'}
                  </span>
                  <span className={styles.badgeDays}>{badge.days}일</span>
                  <span className={styles.badgeLabel}>{badge.label}</span>
                  <span className="sr-only">{earned ? '획득' : '미획득'}</span>
                </li>
              );
            })}
          </ul>
          {next && (
            <p className={styles.next}>
              {next.emoji} {next.label}까지 최장 기록 {next.days - longest}일 남았어요
            </p>
          )}
        </div>
      )}
    </section>
  );
}
