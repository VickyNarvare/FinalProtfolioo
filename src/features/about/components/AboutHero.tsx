import { Container } from '../../../shared/components/Container';
import { Counter } from '../../../shared/components/Counter';
import { Reveal } from '../../../shared/components/Reveal';
import { projects } from '../../projects/data/projects';
import { skills } from '../../skills/data/skills';

const stats = [
  { value: 1, suffix: '+', label: 'Years building' },
  { value: projects.length, suffix: '', label: 'Projects shipped' },
  {
    value: new Set(Object.values(skills).flat()).size,
    suffix: '',
    label: 'Technologies used',
  },
  { value: 24, suffix: 'h', label: 'Typical reply' },
];

const details = [
  { label: 'Role', value: 'MERN Stack Developer' },
  { label: 'Based in', value: 'Indore, Madhya Pradesh' },
  { label: 'Education', value: 'MCA candidate, DAVV' },
  { label: 'Focus', value: 'Full-stack web applications' },
  { label: 'Availability', value: 'Freelance & full-time' },
];

export const AboutHero = () => (
  <section id="about" className="scroll-mt-24 pb-20 pt-28 md:pb-28 md:pt-32">
    <Container>
      <Reveal className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] tracking-[0.12em]" y={12}>
        <p className="text-primary">About</p>
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background-card/80 px-3.5 py-1.5 text-font-muted">
          <span
            aria-hidden="true"
            className="status-dot size-1.5 rounded-full bg-primary"
          />
          Open to freelance &amp; full-time
        </p>
      </Reveal>

      <h1
        aria-label="About Vicky Narvare, MERN Stack Developer"
        className="mt-8 text-[clamp(2.85rem,10.5vw,8.75rem)] font-semibold leading-[0.88] tracking-[-0.03em] md:mt-10"
      >
        About <span className="text-gradient">Vicky Narvare</span>
      </h1>

      <div className="mt-12 grid gap-10 border-t border-border pt-10 md:mt-16 md:grid-cols-12 md:gap-12">
        <Reveal as="div" className="space-y-5 md:col-span-7">
          <p className="text-xl font-semibold leading-relaxed tracking-tight text-font md:text-2xl">
            I&apos;m Vicky, a full-stack developer in Indore. I like the part of
            the work where the interface, the API and the data have to agree —
            and the result still has to feel fast on a real phone.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-font-muted md:text-lg">
            My work sits between design and engineering. I care about how a
            product feels, but just as much about how it holds up: accessible
            markup, sensible state, clean endpoints and pages that stay quick on
            a mid-range device.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-font-muted md:text-lg">
            I&apos;m completing an MCA at DAVV while training at Seriyans Coding
            School, and building full-stack projects alongside both. If you need
            someone who can take a feature from idea to deployment, we should
            talk.
          </p>
        </Reveal>

        <Reveal
          as="dl"
          delay={0.08}
          className="self-start border-t border-border md:col-span-5 md:border-t-0"
        >
          {details.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4 text-sm"
            >
              <dt className="font-mono text-[10px] tracking-[0.12em] text-font-light">
                {item.label}
              </dt>
              <dd className="text-font">{item.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>

      <Reveal
        as="dl"
        className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:mt-20 md:grid-cols-4"
      >
        {stats.map((stat, index) => (
          <div key={stat.label} className="bg-background-card px-5 py-6">
            <dt className="font-heading text-3xl font-semibold tabular-nums tracking-[-0.02em] text-primary md:text-4xl">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                delay={index * 0.08}
              />
            </dt>
            <dd className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
              {stat.label}
            </dd>
          </div>
        ))}
      </Reveal>
    </Container>
  </section>
);
