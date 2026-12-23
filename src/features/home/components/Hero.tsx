import { LuArrowDown, LuArrowUpRight, LuTerminal } from 'react-icons/lu';
import { Link } from 'react-router';
import { Button } from '../../../shared/components/Button';
import { Container } from '../../../shared/components/Container';
import { CopyEmailButton } from '../../../shared/components/CopyEmailButton';
import { Reveal } from '../../../shared/components/Reveal';
import { contact } from '../../../shared/data/site';
import { projects } from '../../projects/data/projects';
import { skills } from '../../skills/data/skills';
import { HeroVisual } from './HeroVisual';

const totalSkills = new Set(Object.values(skills).flat()).size;

const highlights = [
  { label: 'Shipped', value: `${projects.length} live apps`, note: 'All documented' },
  { label: 'Toolbox', value: `${totalSkills} tools`, note: 'React to MongoDB' },
  { label: 'Based in', value: 'Indore, India', note: 'Remote worldwide' },
  { label: 'Response', value: 'Within 24h', note: 'Direct reply' },
];

export const Hero = () => (
  <section
    id="home"
    className="relative overflow-x-clip pb-16 pt-28 md:pb-24 md:pt-36"
  >
    {/* Architectural grid & centered emerald spotlight beam */}
    <div
      aria-hidden="true"
      className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[78%] opacity-75"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-10 h-80 w-[min(92vw,52rem)] -translate-x-1/2 rounded-full bg-primary/14 blur-3xl"
    />

    <Container className="relative">
      {/* Centered Spotlight Header */}
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Reveal y={10}>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-background-card/90 px-4 py-1.5 font-mono text-[11px] tracking-[0.06em] text-font-muted shadow-sm backdrop-blur-md transition-colors duration-200 hover:border-primary/50 hover:text-font"
          >
            <span
              aria-hidden="true"
              className="status-dot size-1.5 rounded-full bg-primary"
            />
            <span>Available for freelance &amp; full-time</span>
            <span aria-hidden="true" className="text-border-primary">
              ·
            </span>
            <span className="text-primary">Let&apos;s talk</span>
            <LuArrowUpRight
              aria-hidden="true"
              size={13}
              className="text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>

        <Reveal y={16} delay={0.05}>
          <h1
            aria-label="Vicky Narvare — Engineering fast, accessible web products"
            className="mt-7 text-[clamp(2.85rem,7.2vw,6.15rem)] font-semibold leading-[0.94] tracking-[-0.035em] text-font"
          >
            Engineering fast,{' '}
            <span className="text-gradient">accessible</span> web products.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-font-muted md:text-lg">
            I&apos;m <span className="font-medium text-font">Vicky Narvare</span>{' '}
            — a full-stack MERN developer in Indore turning ideas into reliable
            React interfaces, Node.js APIs and MongoDB data layers.
          </p>
        </Reveal>

        <Reveal
          y={14}
          delay={0.1}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button href="/projects" variant="solid" className="group px-5">
            Explore selected work
            <LuArrowUpRight
              aria-hidden="true"
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Button>
          <Button href="/contact" className="px-5">
            Start a project
          </Button>
          <CopyEmailButton email={contact.email} label="Copy email" />
        </Reveal>
      </div>

      {/* Floating Hero Product Cockpit: interactive terminal + telemetry bento column */}
      <Reveal
        y={24}
        delay={0.16}
        className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-12 lg:items-stretch"
      >
        <div className="lg:col-span-7">
          <HeroVisual />
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="bento-card flex flex-col justify-between rounded-2xl p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary">
                {item.label}
              </span>
              <div className="mt-6">
                <p className="font-heading text-xl font-semibold tabular-nums tracking-[-0.02em] text-font sm:text-2xl">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.06em] text-font-light">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Bottom anchor cue */}
      <Reveal
        delay={0.2}
        y={8}
        className="mt-10 hidden items-center justify-between md:flex"
      >
        <a
          href="#showcase"
          className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-font-light transition-colors duration-150 hover:text-primary"
        >
          <span className="flex size-7 items-center justify-center rounded-full border border-border bg-background-card transition-colors group-hover:border-primary/50 group-hover:bg-accent-soft">
            <LuArrowDown
              aria-hidden="true"
              size={13}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </span>
          Scroll to showcase
        </a>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-font-light">
          <LuTerminal aria-hidden="true" size={13} className="text-primary" />
          MCA @ DAVV · Seriyans Coding School
        </span>
      </Reveal>
    </Container>
  </section>
);
