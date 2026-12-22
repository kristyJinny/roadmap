import type { ComponentProps } from 'react';
import { Link, type LinkProps } from 'react-router';
import { cx } from '@/lib/cx';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost' | 'stamp';
type Size = 'sm' | 'md' | 'lg';

interface StyleProps {
  variant?: Variant;
  size?: Size;
  block?: boolean;
}

const buttonClass = ({ variant = 'primary', size = 'md', block }: StyleProps, className?: string) =>
  cx(styles.button, styles[variant], styles[size], block && styles.block, className);

export type ButtonProps = ComponentProps<'button'> & StyleProps;

export function Button({ variant, size, block, className, type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size, block }, className)} {...rest} />;
}

export type ButtonLinkProps = LinkProps & StyleProps;

/** 버튼 모양의 라우터 링크 */
export function ButtonLink({ variant, size, block, className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClass({ variant, size, block }, className)} {...rest} />;
}
