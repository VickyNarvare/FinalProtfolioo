import { Link } from 'react-router';
import { cn } from '../../lib/utils';
import type { ReactNode } from 'react';

interface ButtonProps {
  href: string;
  variant?: 'solid' | 'outline';
  className?: string;
  children: ReactNode;
}

export const Button = ({
  href,
  variant = 'outline',
  className: extraClassName,
  children,
}: ButtonProps) => {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const className = cn(
    'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4.5 py-2.5 font-mono text-[12px] font-semibold tracking-[0.04em] transition-all duration-200 hover:-translate-y-px active:translate-y-0',
    variant === 'solid'
      ? 'bg-primary text-primary-foreground shadow-sm hover:bg-primary-dark'
      : 'border border-border bg-background-card text-font hover:border-primary/60 hover:bg-accent-soft hover:text-primary',
    extraClassName
  );

  return external ? (
    <a
      href={href}
      className={className}
      {...(href.startsWith('http') && {
        target: '_blank',
        rel: 'noopener noreferrer',
      })}
    >
      {children}
    </a>
  ) : (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
};
