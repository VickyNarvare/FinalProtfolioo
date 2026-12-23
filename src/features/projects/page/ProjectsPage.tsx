import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { ProjectGrid } from '../components/ProjectGrid';
import { projects } from '../data/projects';

type FilterKey = 'all' | 'apps' | 'business' | 'creative';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'apps', label: 'Apps & Admin' },
  { key: 'business', label: 'Business Sites' },
  { key: 'creative', label: 'Portfolio' },
];

const classifyProject = (slug: string): Exclude<FilterKey, 'all'> => {
  if (slug === 'foodie-delight' || slug === 'coffee-cup') return 'apps';
  if (slug === 'noir-frame-studio') return 'creative';
  return 'business';
};

export const ProjectsPage = () => {
  const [active, setActive] = useState<FilterKey>('all');

  const counts = useMemo(() => {
    const map: Record<FilterKey, number> = {
      all: projects.length,
      apps: 0,
      business: 0,
      creative: 0,
    };
    for (const p of projects) {
      map[classifyProject(p.slug)] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(
    () =>
      active === 'all'
        ? projects
        : projects.filter((p) => classifyProject(p.slug) === active),
    [active]
  );

  return (
    <div className="pb-20 pt-28 md:pt-32">
      <Container>
        <SectionHeading
          as="h1"
          size="page"
          label="Projects"
          lines={['Case studies, not just screenshots']}
        />

        <Reveal
          className="mb-10 grid gap-6 border-t border-border pt-6 md:grid-cols-12 md:items-end"
          y={18}
        >
          <p className="max-w-2xl leading-relaxed text-font-muted md:col-span-6">
            Each build starts with a problem worth solving. Below are the
            decisions, the trade-offs and the working product — not just the
            final screen.
          </p>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 md:col-span-6 md:justify-end"
          >
            {filters.map((filter) => {
              const isSelected = active === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActive(filter.key)}
                  aria-pressed={isSelected}
                  className={`relative isolate inline-flex min-h-9 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors duration-150 ${
                    isSelected
                      ? 'border-primary/40 font-semibold text-primary-foreground'
                      : 'border-border bg-background-card text-font-muted hover:border-primary/50 hover:text-primary'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-primary"
                    />
                  )}
                  <span>{filter.label}</span>
                  <span
                    className={`tabular-nums text-[10px] ${
                      isSelected ? 'text-primary-foreground/80' : 'text-font-light'
                    }`}
                  >
                    {counts[filter.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <p aria-live="polite" className="sr-only">
          Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        </p>

        <ProjectGrid items={filtered} />
      </Container>
    </div>
  );
};
