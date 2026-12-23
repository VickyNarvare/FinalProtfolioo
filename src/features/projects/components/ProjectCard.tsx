import { FaGithub } from 'react-icons/fa6';
import { LuArrowUpRight } from 'react-icons/lu';
import { Link } from 'react-router';
import { Button } from '../../../shared/components/Button';
import type { Project } from '../../../types/project';
import { ProjectPreview } from './ProjectPreview';

export const ProjectCard = ({
  project: p,
  index,
}: {
  project: Project;
  index: number;
}) => (
  <article className="bento-card group grid gap-6 overflow-hidden rounded-2xl p-4 sm:p-6 md:grid-cols-12 md:items-center md:gap-8 lg:p-7">
    <Link
      to={`/projects/${p.slug}`}
      aria-label={`Open ${p.name} case study`}
      className="relative block overflow-hidden rounded-xl border border-border bg-background-secondary md:col-span-7 lg:col-span-7"
    >
      <ProjectPreview
        project={p}
        priority={index === 0}
        className="w-full group-hover:scale-[1.035]"
      />
      {/* Subtle scrim and CTA cue revealed on hover without obstructing default view. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-1.5 items-center gap-1.5 rounded-full bg-background/95 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-font opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
      >
        Open case study
        <LuArrowUpRight size={13} className="text-primary" />
      </span>
    </Link>

    <div className="flex min-w-0 flex-col px-1 pb-2 md:col-span-5 md:px-0 md:pb-0 lg:col-span-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center rounded-md border border-primary/25 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-primary">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
          {p.category}
        </span>
      </div>

      <h3 className="mt-4 text-3xl font-semibold leading-[1] tracking-[-0.025em] md:text-4xl lg:text-[2.65rem]">
        <Link
          to={`/projects/${p.slug}`}
          className="transition-colors duration-150 hover:text-primary"
        >
          {p.name}
        </Link>
      </h3>

      <p className="mt-3.5 max-w-md text-sm leading-relaxed text-font-muted md:text-base">
        {p.subtitle ?? p.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
        {p.tech.map((item) => (
          <li
            key={item}
            className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-font-muted"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap items-center gap-2.5">
        <Button href={`/projects/${p.slug}`} variant="solid">
          Read case study
        </Button>
        {p.live && (
          <Button href={p.live}>
            Live site
            <LuArrowUpRight aria-hidden="true" size={14} />
          </Button>
        )}
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${p.name} source code on GitHub`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-font-muted transition-all duration-200 hover:-translate-y-px hover:border-primary/50 hover:bg-accent-soft hover:text-primary"
          >
            <FaGithub aria-hidden="true" size={16} />
          </a>
        )}
      </div>
    </div>
  </article>
);
