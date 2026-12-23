import {
  FaNodeJs,
  FaReact,
} from 'react-icons/fa6';
import {
  LuArrowUpRight,
  LuCompass,
  LuLayers,
  LuMapPin,
  LuSparkles,
} from 'react-icons/lu';
import {
  SiExpress,
  SiFramer,
  SiMongodb,
  SiNextdotjs,
  SiTailwindcss,
} from 'react-icons/si';
import { Link } from 'react-router';
import { Container } from '../../../shared/components/Container';
import { Counter } from '../../../shared/components/Counter';
import { Reveal } from '../../../shared/components/Reveal';
import { SectionHeading } from '../../../shared/components/SectionHeading';
import { projects } from '../../projects/data/projects';
import { skills } from '../../skills/data/skills';

const coreStack = [
  { name: 'React', icon: FaReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Express.js', icon: SiExpress },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Framer Motion', icon: SiFramer },
];

const totalSkills = new Set(Object.values(skills).flat()).size;
const totalAreas = Object.keys(skills).length;

const craftPoints = [
  'Accessible semantic markup',
  'Mobile-first responsive grids',
  'Clean API & shared state',
  'Performance & reduced-motion ready',
];

export const HomeBento = () => (
  <section className="border-t border-border/70 py-20 md:py-28">
    <Container>
      <SectionHeading
        size="md"
        label="Snapshot"
        lines={['How the work comes together']}
      />

      <div className="grid gap-4 md:grid-cols-12 md:gap-5">
        {/* Card 1: Core stack showcase */}
        <Reveal className="md:col-span-7" y={22}>
          <div className="bento-card flex h-full flex-col justify-between rounded-2xl p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                  <LuLayers aria-hidden="true" size={14} />
                  Core stack
                </p>
                <Link
                  to="/skills"
                  className="group inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-font-light transition-colors hover:text-primary"
                >
                  All {totalSkills} tools
                  <LuArrowUpRight
                    aria-hidden="true"
                    size={13}
                    className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] md:text-3xl">
                Built around the modern MERN ecosystem
              </h3>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-font-muted md:text-base">
                Interfaces, APIs, styling and motion that work together as one
                cohesive codebase.
              </p>
            </div>

            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Core technologies">
              {coreStack.map(({ name, icon: Icon }) => (
                <li
                  key={name}
                  className="group/chip inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-font transition-colors duration-150 hover:border-primary/50 hover:bg-accent-soft"
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-primary"
                  />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Card 2: Numbers at a glance */}
        <Reveal className="md:col-span-5" delay={0.05} y={22}>
          <div className="bento-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 md:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-secondary-accent/18 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-primary/14 blur-2xl"
            />
            <p className="relative inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
              <LuSparkles aria-hidden="true" size={14} />
              By the numbers
            </p>

            <dl className="relative mt-8 grid grid-cols-2 gap-6">
              <div>
                <dt className="font-heading text-4xl font-semibold tabular-nums tracking-[-0.03em] text-font md:text-5xl">
                  <Counter value={projects.length} />
                </dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
                  Shipped projects
                </dd>
              </div>
              <div>
                <dt className="font-heading text-4xl font-semibold tabular-nums tracking-[-0.03em] md:text-5xl">
                  <span className="text-gradient">
                    <Counter value={totalSkills} delay={0.06} />
                  </span>
                </dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
                  Tools · {totalAreas} areas
                </dd>
              </div>
              <div className="col-span-2 border-t border-border pt-5">
                <dt className="font-heading text-3xl font-semibold tabular-nums tracking-[-0.02em] text-font">
                  <Counter value={24} suffix="h" delay={0.12} />
                </dt>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
                  Typical reply time for project briefs &amp; roles
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>

        {/* Card 3: Engineering standards */}
        <Reveal className="md:col-span-5" delay={0.08} y={22}>
          <div className="bento-card flex h-full flex-col justify-between rounded-2xl p-6 md:p-8">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                <LuCompass aria-hidden="true" size={14} />
                Standards
              </p>
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] md:text-2xl">
                Quality built in, not bolted on
              </h3>
            </div>
            <ul className="mt-6 space-y-2.5">
              {craftPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm text-font-muted"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-primary"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Card 4: Currently & Location */}
        <Reveal className="md:col-span-7" delay={0.1} y={22}>
          <Link
            to="/about"
            className="bento-card group flex h-full flex-col justify-between rounded-2xl p-6 md:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                <LuMapPin aria-hidden="true" size={14} />
                Indore, India
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-font-muted">
                <span
                  aria-hidden="true"
                  className="status-dot size-1.5 rounded-full bg-primary"
                />
                2026 — Present
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-lg">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] transition-colors duration-150 group-hover:text-primary md:text-3xl">
                  MCA candidate at DAVV &amp; MERN trainee at Seriyans Coding
                  School
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-font-muted">
                  Deepening full-stack architecture while shipping live projects
                  for real users and collaborating on freelance or full-time
                  builds.
                </p>
              </div>
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-font-muted transition-all duration-200 group-hover:border-primary/60 group-hover:bg-accent-soft group-hover:text-primary">
                <LuArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </Container>
  </section>
);
