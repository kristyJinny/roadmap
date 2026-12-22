import { Link, NavLink } from 'react-router';
import { useProgress } from '@/features/progress/ProgressProvider';
import { getClearedCount } from '@/features/progress/selectors';
import { getCurrentStreak, hasStudiedToday } from '@/features/streak/streak';
import { stages } from '@/data/stages';
import { cx } from '@/lib/cx';
import { ThemeToggle } from './ThemeToggle';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: '로드맵', end: true },
  { to: '/stamps', label: '도장 수첩' },
  { to: '/styleguide', label: '스타일 가이드' },
];

export function Header() {
  const { state } = useProgress();
  const cleared = getClearedCount(state);
  const streak = getCurrentStreak(state.activeDays);
  const studiedToday = hasStudiedToday(state.activeDays);

  return (
    <header className={styles.header}>
      <div className={cx('container', styles.inner)}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoMark} aria-hidden="true">
            🥋
          </span>
          <span>
            FE <strong>도장깨기</strong>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="주요 메뉴">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => cx(styles.navLink, isActive && styles.active)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link
            to="/stamps"
            className={cx(styles.chip, !studiedToday && styles.chipDim)}
            aria-label={`연속 학습 ${streak}일${studiedToday ? '' : ', 오늘 아직 학습 전'}`}
          >
            <span aria-hidden="true">🔥</span>
            <strong>{streak}</strong>
          </Link>
          <Link
            to="/stamps"
            className={styles.chip}
            aria-label={`획득한 도장 ${cleared}개 / 전체 ${stages.length}개`}
          >
            <span aria-hidden="true">🔴</span>
            <strong>{cleared}</strong>
            <span className={styles.chipTotal}>/ {stages.length}</span>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
