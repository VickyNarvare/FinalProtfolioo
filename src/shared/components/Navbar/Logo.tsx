import { Link } from 'react-router';

const Logo = () => {
  return (
    <Link
      to="/"
      className="group flex shrink-0 cursor-pointer items-center gap-2.5"
      aria-label="Vicky Narvare - Home"
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/35 bg-background-card font-heading text-xs font-semibold tracking-tight text-font shadow-[0_0_20px_-8px_var(--color-primary)] transition-all duration-200 group-hover:border-primary group-hover:bg-accent-soft"
      >
        V<span className="text-gradient">N</span>
      </span>
      <span className="flex shrink-0 flex-col leading-none">
        <span className="font-heading text-[0.98rem] font-semibold tracking-tight text-font transition-colors duration-150 group-hover:text-primary">
          Vicky Narvare
        </span>
        <span className="mt-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-font-light">
          MERN Developer
        </span>
      </span>
    </Link>
  );
};

export default Logo;
