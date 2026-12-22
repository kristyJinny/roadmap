import type { ComponentProps } from 'react';
import { cx } from '@/lib/cx';
import styles from './Card.module.css';

type CardProps = ComponentProps<'div'> & {
  padding?: 'sm' | 'md' | 'lg';
  /** 종이 위 카드처럼 테두리 + 팝 그림자 */
  pop?: boolean;
};

export function Card({ padding = 'md', pop = false, className, ...rest }: CardProps) {
  return <div className={cx(styles.card, styles[padding], pop && styles.pop, className)} {...rest} />;
}
