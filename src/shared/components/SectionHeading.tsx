import { cn } from '../../lib/utils';
import { WordReveal } from './WordReveal';

const sizes = {
  sm: 'text-3xl leading-[0.95] md:text-4xl',
  md: 'text-4xl leading-[0.95] md:text-5xl',
  lg: 'text-5xl leading-[0.92] md:text-6xl',
  page: 'text-5xl leading-[0.9] md:text-7xl lg:text-8xl',
} as const;

export const SectionHeading = ({
  label,
  lines,
  as: Heading = 'h2',
  size = 'md',
  className,
}: {
  label: string;
  lines: string[];
  as?: 'h1' | 'h2';
  size?: keyof typeof sizes;
  className?: string;
}) => (
  <div className={cn('mb-10 md:mb-14', className)}>
    <p className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
      <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-primary to-secondary-accent" />
      {label}
    </p>
    <Heading
      className={cn(
        'mt-3.5 max-w-4xl font-semibold tracking-[-0.025em]',
        sizes[size]
      )}
    >
      {lines.map((line, index) => (
        <WordReveal key={line} text={line} delay={index * 0.08} />
      ))}
    </Heading>
  </div>
);
