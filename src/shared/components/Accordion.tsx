import { useState } from 'react';
import { cn } from '../../lib/utils';
import type { Item } from '../../types/common';

export const Accordion = ({
  items,
  numbered = false,
}: {
  items: Item[];
  numbered?: boolean;
}) => {
  const [open, setOpen] = useState(0);

  return (
    <div className="border-t border-border">
      {items.map((item, index) => {
        const panelId = `accordion-panel-${index}`;
        const buttonId = `accordion-button-${index}`;
        const expanded = open === index;

        return (
          <div key={item.title} className="border-b border-border">
            <button
              id={buttonId}
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setOpen(expanded ? -1 : index)}
              className="group flex w-full cursor-pointer items-baseline gap-4 py-5 text-left"
            >
              {numbered && (
                <span className="font-mono text-[10px] font-semibold text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
              )}
              <span className="flex-1 font-heading text-2xl font-medium tracking-tight transition-colors duration-150 group-hover:text-primary md:text-3xl">
                {item.title}
              </span>
              <span
                className={cn(
                  'inline-flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-background-card font-mono text-base leading-none text-primary transition-all duration-200',
                  expanded && 'rotate-45 border-primary/40 bg-accent-soft'
                )}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!expanded}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
                expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <div
                  className={cn(
                    'max-w-xl space-y-3 pb-6 text-font-muted',
                    numbered && 'md:pl-10'
                  )}
                >
                  <p className="leading-relaxed">{item.desc}</p>
                  {item.detail && (
                    <p className="font-mono text-[11px] leading-relaxed text-font">
                      {item.detail}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
