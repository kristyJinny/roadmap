import { useId, type CSSProperties } from 'react';
import { cx, formatDate, pad2 } from '@/lib/cx';
import styles from './Stamp.module.css';

interface StampProps {
  stageNo: number;
  label: string;
  emoji: string;
  /** 획득일(ISO). 없으면 빈 도장 자리 */
  clearedAt?: string | null;
  size?: number;
  /** 찍히는 애니메이션 */
  animate?: boolean;
  className?: string;
}

/**
 * 도장 컴포넌트
 * - SVG textPath로 원형 텍스트
 * - feTurbulence 필터로 인주가 번진 질감 표현
 */
export function Stamp({
  stageNo,
  label,
  emoji,
  clearedAt,
  size = 120,
  animate = false,
  className,
}: StampProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const pathId = `stamp-path-${uid}`;
  const filterId = `stamp-ink-${uid}`;
  const stamped = Boolean(clearedAt);

  if (!stamped) {
    return (
      <div
        className={cx(styles.empty, className)}
        style={{ width: size, height: size }}
        aria-label={`스테이지 ${stageNo} 도장 미획득`}
        role="img"
      >
        <span className={styles.emptyNo}>{pad2(stageNo)}</span>
        <span className={styles.emptyQ}>?</span>
      </div>
    );
  }

  return (
    <svg
      className={cx(styles.stamp, animate && styles.animate, className)}
      style={{ width: size, height: size } as CSSProperties}
      viewBox="0 0 120 120"
      role="img"
      aria-label={`스테이지 ${stageNo} ${label} 클리어 도장`}
    >
      <defs>
        <path id={pathId} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        <filter id={filterId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={stageNo} />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>

      <g filter={`url(#${filterId})`} fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="56" strokeWidth="4" />
        <circle cx="60" cy="60" r="42" strokeWidth="1.5" />
        <text
          fill="currentColor"
          stroke="none"
          fontSize="9.5"
          fontWeight="800"
          letterSpacing="2.4"
        >
          <textPath href={`#${pathId}`}>
            {`★ STAGE ${pad2(stageNo)} · ${label} · CLEAR ★`}
          </textPath>
        </text>
        {/* 부모 g의 fill="none"을 상속하면 이모지가 그려지지 않으므로 fill을 지정 */}
        <text
          x="60"
          y="64"
          textAnchor="middle"
          fill="currentColor"
          fontSize="30"
          stroke="none"
        >
          {emoji}
        </text>
        {clearedAt && (
          <text
            x="60"
            y="84"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontSize="7.5"
            fontWeight="700"
          >
            {formatDate(clearedAt)}
          </text>
        )}
      </g>
    </svg>
  );
}
