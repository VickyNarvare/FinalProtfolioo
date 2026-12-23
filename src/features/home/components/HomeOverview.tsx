import { LuArrowUpRight } from 'react-icons/lu';
import { Link } from 'react-router';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { projects } from '../../projects/data/projects';
import { SectionHeading } from '../../../shared/components/SectionHeading';

const overview = [
  {
    number: '01',
    label: 'About',
    title: 'How I got here',
    description:
      'A computer science graduate, an MCA candidate and a developer who likes the whole build — interface, API and data.',
    href: '/about',
  },
  {
    number: '02',
    label: 'Projects',
    title: `${projects.length} shipped projects`,
    description:
      'Ordering flows, an admin-backed storefront, a photography portfolio and two business sites. All live, all documented.',
    href: '/projects',
  },
  {
    number: '03',
    label: 'Skills',
    title: 'Tools I ship with',
    description:
      'React, Next.js, Node.js, Express, MongoDB, and the styling and motion around them.',
    href: '/skills',
  },
  {
    number: '04',
    label: 'Contact',
    title: 'Have something to build?',
    description:
      'Freelance projects and full-time roles. Send a short brief and I will reply within 24 hours with a clear next step.',
    href: '/contact',
  },
];

export const HomeOverview = () => (
  <section className="border-t border-border/70 py-20 md:py-28">
    <Container>
      <SectionHeading size="md" label="Explore" lines={['The short version']} />

      <div className="grid gap-5 md:grid-cols-2">
        {overview.map((item, index) => (
          <Reveal key={item.href} delay={Math.min(index * 0.05, 0.2)} y={20}>
            <Link
              to={item.href}
              className="bento-card group flex h-full flex-col justify-between rounded-2xl p-6 md:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                    <span className="tabular-nums text-font-light">
                      {item.number}
                    </span>
                    <span aria-hidden="true">/</span>
                    {item.label}
                  </span>
                  <span className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-font-light transition-all duration-200 group-hover:border-primary/50 group-hover:bg-accent-soft group-hover:text-primary">
                    <LuArrowUpRight
                      aria-hidden="true"
                      size={15}
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] transition-colors duration-150 group-hover:text-primary md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-font-muted md:text-base">
                  {item.description}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
);
