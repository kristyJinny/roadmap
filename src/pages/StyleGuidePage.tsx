import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Stamp } from '@/components/ui/Stamp';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { cx } from '@/lib/cx';
import styles from './StyleGuidePage.module.css';

/* 토큰 문서용 목록 — 실제 값은 styles/tokens.css 가 단일 소스 */
const COLOR_GROUPS = [
  {
    name: 'Brand',
    tokens: ['--color-primary-50', '--color-primary-100', '--color-primary-200', '--color-primary-500', '--color-primary-600', '--color-primary-700', '--color-stamp', '--color-stamp-soft'],
  },
  {
    name: 'Neutral',
    tokens: ['--color-bg', '--color-surface', '--color-surface-muted', '--color-border', '--color-border-strong', '--color-text', '--color-text-muted', '--color-text-subtle'],
  },
  {
    name: 'Semantic',
    tokens: ['--color-success', '--color-success-soft', '--color-warning', '--color-warning-soft', '--color-danger', '--color-danger-soft', '--color-locked'],
  },
  {
    name: 'Stage (띠 색상)',
    tokens: ['--stage-1', '--stage-2', '--stage-3', '--stage-4', '--stage-5', '--stage-6', '--stage-7'],
  },
];

const TYPE_SCALE = [
  { token: '--fs-3xl', label: '3XL · 페이지 타이틀', weight: 800 },
  { token: '--fs-2xl', label: '2XL · 섹션 타이틀', weight: 800 },
  { token: '--fs-xl', label: 'XL · 카드 타이틀', weight: 700 },
  { token: '--fs-lg', label: 'LG · 본문 강조 / 리드', weight: 500 },
  { token: '--fs-md', label: 'MD · 기본 본문', weight: 400 },
  { token: '--fs-sm', label: 'SM · 보조 텍스트', weight: 400 },
  { token: '--fs-xs', label: 'XS · 캡션 / 배지', weight: 700 },
];

const SPACES = ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16'];
const RADII = ['sm', 'md', 'lg', 'xl', 'full'];
const SHADOWS = ['sm', 'md', 'lg', 'pop'];

const BREAKPOINTS = [
  { name: 'Mobile', range: '~ 767px', rule: '기본 스타일 (모바일 퍼스트)' },
  { name: 'Tablet', range: '768px ~', rule: '@media (min-width: 768px)' },
  { name: 'Desktop', range: '1024px ~', rule: '@media (min-width: 1024px)' },
];

function Section({ id, title, desc, children }: { id: string; title: string; desc?: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <header>
        <h2 id={`${id}-title`} className={styles.sectionTitle}>
          {title}
        </h2>
        {desc && <p className={styles.sectionDesc}>{desc}</p>}
      </header>
      {children}
    </section>
  );
}

export default function StyleGuidePage() {
  return (
    <div className={cx('container', styles.page)}>
      <title>스타일 가이드 · FE 도장깨기</title>

      <header className={styles.head}>
        <span className={styles.eyebrow}>DESIGN SYSTEM v0.1</span>
        <h1 className={styles.title}>스타일 가이드</h1>
        <p className={styles.desc}>
          컨셉: <b>종이 수첩 위의 도장</b>. 따뜻한 종이 톤 배경, 굵은 잉크 테두리, 아래로 떨어지는 팝 그림자,
          빨간 인주 컬러를 포인트로 사용합니다. 모든 값은 <code>src/styles/tokens.css</code>의 CSS 변수로 관리합니다.
        </p>
        <nav className={styles.toc} aria-label="스타일 가이드 목차">
          {['colors', 'typography', 'spacing', 'radius', 'breakpoints', 'components'].map((id) => (
            <a key={id} href={`#${id}`}>
              #{id}
            </a>
          ))}
        </nav>
      </header>

      <Section id="colors" title="Colors" desc="스와치를 확인하고 토큰명을 그대로 var()로 사용하세요.">
        {COLOR_GROUPS.map((group) => (
          <div key={group.name} className={styles.colorGroup}>
            <h3 className={styles.groupTitle}>{group.name}</h3>
            <ul className={styles.swatches}>
              {group.tokens.map((token) => (
                <li key={token} className={styles.swatch}>
                  <span className={styles.chip} style={{ background: `var(${token})` }} />
                  <code>{token}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section id="typography" title="Typography" desc="Pretendard Variable · 큰 사이즈는 clamp()로 유동 조절됩니다.">
        <Card padding="lg">
          <ul className={styles.typeList}>
            {TYPE_SCALE.map((t) => (
              <li key={t.token} className={styles.typeRow}>
                <code>{t.token}</code>
                <span style={{ fontSize: `var(${t.token})`, fontWeight: t.weight, lineHeight: 1.3 }}>
                  {t.label} — 도장깨기 Aa
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <Section id="spacing" title="Spacing" desc="4px 그리드 기반.">
        <Card padding="lg">
          <ul className={styles.spaceList}>
            {SPACES.map((s) => (
              <li key={s} className={styles.spaceRow}>
                <code>--space-{s}</code>
                <span className={styles.spaceBar} style={{ width: `var(--space-${s})` }} />
                <span className={styles.muted}>{Number(s) * 4}px</span>
              </li>
            ))}
          </ul>
        </Card>
      </Section>

      <Section id="radius" title="Radius & Shadow">
        <div className={styles.boxes}>
          {RADII.map((r) => (
            <div key={r} className={styles.box} style={{ borderRadius: `var(--radius-${r})` }}>
              <code>--radius-{r}</code>
            </div>
          ))}
        </div>
        <div className={styles.boxes}>
          {SHADOWS.map((s) => (
            <div key={s} className={styles.box} style={{ boxShadow: `var(--shadow-${s})`, border: s === 'pop' ? '2px solid var(--color-text)' : undefined }}>
              <code>--shadow-{s}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section id="breakpoints" title="Breakpoints" desc="CSS 변수는 미디어쿼리에서 쓸 수 없으므로 아래 규칙을 고정값으로 사용합니다.">
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">이름</th>
                <th scope="col">범위</th>
                <th scope="col">규칙</th>
              </tr>
            </thead>
            <tbody>
              {BREAKPOINTS.map((bp) => (
                <tr key={bp.name}>
                  <th scope="row">{bp.name}</th>
                  <td>{bp.range}</td>
                  <td>
                    <code>{bp.rule}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="components" title="Components">
        <div className={styles.compGrid}>
          <Card padding="lg" className={styles.comp}>
            <h3 className={styles.groupTitle}>Button · variant</h3>
            <div className={styles.row}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="stamp">🔴 Stamp</Button>
              <Button disabled>Disabled</Button>
            </div>
            <h3 className={styles.groupTitle}>Button · size</h3>
            <div className={styles.row}>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Card>

          <Card padding="lg" className={styles.comp}>
            <h3 className={styles.groupTitle}>Badge · tone</h3>
            <div className={styles.row}>
              <Badge>Neutral</Badge>
              <Badge tone="primary">Primary</Badge>
              <Badge tone="success" icon="✓">
                클리어
              </Badge>
              <Badge tone="warning" icon="🔥">
                수련 중
              </Badge>
              <Badge tone="danger">Danger</Badge>
              <Badge tone="locked" icon="🔒">
                잠김
              </Badge>
            </div>
            <h3 className={styles.groupTitle}>ProgressBar</h3>
            <ProgressBar value={35} label="예시 진행률" showValue />
            <ProgressBar value={80} label="예시 진행률" color="var(--stage-4)" size="sm" showValue />
          </Card>

          <Card padding="lg" className={styles.comp}>
            <h3 className={styles.groupTitle}>Stamp · 상태</h3>
            <div className={styles.row}>
              <Stamp stageNo={1} label="HTML" emoji="🧱" clearedAt={null} size={100} />
              <Stamp stageNo={1} label="HTML" emoji="🧱" clearedAt="2026-12-17T00:00:00.000Z" size={100} />
              <Stamp stageNo={7} label="MASTER" emoji="🚀" clearedAt="2026-12-17T00:00:00.000Z" size={100} />
            </div>
          </Card>

          <Card padding="lg" pop className={styles.comp}>
            <h3 className={styles.groupTitle}>Card · pop</h3>
            <p className={styles.muted}>
              강조가 필요한 카드에는 <code>pop</code> prop으로 잉크 테두리와 팝 그림자를 적용합니다.
            </p>
          </Card>
        </div>

        <CodeBlock
          lang="tsx"
          snippet={`<Button variant="stamp" size="lg">🔴 도장 받기</Button>
<Badge tone="success" icon="✓">클리어</Badge>
<ProgressBar value={60} label="진행률" color="var(--stage-2)" showValue />
<Stamp stageNo={2} label="CSS" emoji="🎨" clearedAt={date} size={120} animate />`}
        />
      </Section>
    </div>
  );
}
