import { Link, NavLink } from 'react-router';
import { useProgress } from '@/features/progress/ProgressProvider';
import { getClearedCount } from '@/features/progress/selectors';
import { stages } from '@/data/stages';
import { cx } from '@/lib/cx';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { to: '/', label: '로드맵', end: true },
  { to: '/stamps', label: '도장 수첩' },
  { to: '/styleguide', label: '스타일 가이드' },
];

export function Header() {
  const { state } = useProgress();
  const cleared = getClearedCount(state);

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

        <Link to="/stamps" className={styles.counter} aria-label={`획득한 도장 ${cleared}개 / 전체 ${stages.length}개`}>
          <span aria-hidden="true">🔴</span>
          <strong>{cleared}</strong>
          <span className={styles.counterTotal}>/ {stages.length}</span>
        </Link>
      </div>
    </header>
  );
}
