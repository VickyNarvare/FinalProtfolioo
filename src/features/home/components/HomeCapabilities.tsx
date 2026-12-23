import type { IconType } from 'react-icons';
import { LuCode, LuDatabase, LuSparkles } from 'react-icons/lu';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { services } from '../../../shared/data/site';

const icons: IconType[] = [LuCode, LuDatabase, LuSparkles];

// Surface the three primary disciplines from site.ts cleanly on the home page.
const featured = [services[1], services[2], services[4]].filter(Boolean);

export const HomeCapabilities = () => (
  <section className="border-t border-border/70 py-20 md:py-28">
    <Container>
      <SectionHeading
        size="md"
        label="What I build"
        lines={['From interface to deployment']}
      />

      <div className="grid gap-5 md:grid-cols-3">
        {featured.map((item, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <Reveal key={item.title} delay={idx * 0.06} y={20}>
              <article className="bento-card flex h-full flex-col justify-between rounded-2xl p-6 md:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl border border-primary/25 bg-accent-soft text-primary">
                      <Icon aria-hidden="true" size={18} />
                    </span>
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.12em] text-font-light">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-font-muted">
                    {item.desc}
                  </p>
                </div>

                {item.tech && item.tech.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-border/80 pt-4">
                    {item.tech.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-[10px] text-font-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </Container>
  </section>
);
