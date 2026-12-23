import { FaGithub } from 'react-icons/fa6';
import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu';
import { Link } from 'react-router';
import { Button } from '../../../shared/components/Button';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { ProjectPreview } from '../../projects/components/ProjectPreview';
import { projects } from '../../projects/data/projects';

export const HomeShowcase = () => {
  const [lead, ...rest] = projects.slice(0, 3);

  return (
    <section
      id="showcase"
      className="scroll-mt-24 border-t border-border/70 py-20 md:py-28"
    >
      <Container>
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Selected work"
            lines={['Case studies built to ship']}
            className="mb-0 md:mb-0"
          />
          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-background-card px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-font-muted transition-all duration-200 hover:border-primary/50 hover:bg-accent-soft hover:text-primary md:self-end"
          >
            All {projects.length} projects
            <LuArrowRight
              aria-hidden="true"
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-12">
          {/* Lead hero case study card */}
          {lead && (
            <Reveal className="md:col-span-12" y={24}>
              <article className="bento-card group grid gap-6 overflow-hidden rounded-2xl p-4 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-9 lg:p-7">
                <Link
                  to={`/projects/${lead.slug}`}
                  aria-label={`Open ${lead.name} case study`}
                  className="relative block overflow-hidden rounded-xl border border-border bg-background-secondary lg:col-span-7"
                >
                  <ProjectPreview
                    project={lead}
                    priority
                    className="w-full group-hover:scale-[1.03]"
                  />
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

                <div className="flex min-w-0 flex-col px-1 pb-2 lg:col-span-5 lg:px-0 lg:pb-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-primary">
                      01 · Featured
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
                      {lead.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-3xl font-semibold leading-[1] tracking-[-0.025em] md:text-4xl">
                    <Link
                      to={`/projects/${lead.slug}`}
                      className="transition-colors duration-150 hover:text-primary"
                    >
                      {lead.name}
                    </Link>
                  </h3>
                  <p className="mt-3.5 text-sm leading-relaxed text-font-muted md:text-base">
                    {lead.subtitle ?? lead.description}
                  </p>

                  {lead.features && lead.features.length > 0 && (
                    <ul className="mt-5 grid gap-1.5 text-xs text-font-muted sm:grid-cols-2">
                      {lead.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {lead.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-font-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-2.5">
                    <Button href={`/projects/${lead.slug}`} variant="solid">
                      Read case study
                    </Button>
                    {lead.live && (
                      <Button href={lead.live}>
                        Live site
                        <LuArrowUpRight aria-hidden="true" size={14} />
                      </Button>
                    )}
                    {lead.github && (
                      <a
                        href={lead.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${lead.name} source code on GitHub`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background text-font-muted transition-all duration-200 hover:-translate-y-px hover:border-primary/50 hover:bg-accent-soft hover:text-primary"
                      >
                        <FaGithub aria-hidden="true" size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Twin secondary case study cards */}
          {rest.map((project, idx) => (
            <Reveal
              key={project.slug}
              delay={0.06 + idx * 0.05}
              y={22}
              className="md:col-span-6"
            >
              <article className="bento-card group flex h-full flex-col overflow-hidden rounded-2xl p-4 sm:p-5">
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`Open ${project.name} case study`}
                  className="relative block overflow-hidden rounded-xl border border-border bg-background-secondary"
                >
                  <ProjectPreview
                    project={project}
                    className="w-full group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-1.5 items-center gap-1.5 rounded-full bg-background/95 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-font opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    Case study
                    <LuArrowUpRight size={13} className="text-primary" />
                  </span>
                </Link>

                <div className="mt-5 flex flex-1 flex-col px-1 pb-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex rounded-md border border-primary/25 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-primary">
                      0{idx + 2}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition-colors duration-150 hover:text-primary"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-font-muted">
                    {project.subtitle ?? project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[10px] text-font-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-primary transition-colors hover:text-primary-dark"
                        >
                          Live
                          <LuArrowUpRight aria-hidden="true" size={13} />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.name} source code on GitHub`}
                          className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-background text-font-muted transition-colors hover:border-primary/50 hover:text-primary"
                        >
                          <FaGithub aria-hidden="true" size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
