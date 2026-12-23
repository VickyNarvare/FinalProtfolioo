import { useCallback, useEffect, useRef, useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';
import { cn } from '../../lib/utils';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
  label?: string;
}

/**
 * One-click email copy action with instant visual and screen-reader feedback.
 */
export const CopyEmailButton = ({
  email,
  className,
  label = 'Copy email',
}: CopyEmailButtonProps) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mail client if clipboard permissions are blocked.
      window.location.href = `mailto:${email}`;
    }
  }, [email]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${email}` : `Copy ${email} to clipboard`}
      className={cn(
        'inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-all duration-200',
        copied
          ? 'border-primary/60 bg-accent-soft text-primary'
          : 'border-border bg-background-card text-font-muted hover:border-primary/50 hover:bg-accent-soft hover:text-primary',
        className
      )}
    >
      {copied ? (
        <LuCheck aria-hidden="true" size={13} className="shrink-0" />
      ) : (
        <LuCopy aria-hidden="true" size={13} className="shrink-0" />
      )}
      <span aria-live="polite">{copied ? 'Copied!' : label}</span>
    </button>
  );
};
