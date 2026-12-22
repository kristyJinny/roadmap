import { Outlet, ScrollRestoration } from 'react-router';
import { Header } from './Header';
import styles from './Layout.module.css';

export function Layout() {
  return (
    <div className={styles.layout}>
      <a href="#main" className={styles.skip}>
        본문 바로가기
      </a>
      <Header />
      <main id="main" className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <div className="container">
          <p>© 2026 FE 도장깨기 · 오늘도 한 칸 전진 🥋</p>
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  );
}
