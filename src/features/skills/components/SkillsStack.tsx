import { Link } from 'react-router';
import type { IconType } from 'react-icons';
import {
  FaBootstrap,
  FaCode,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaKey,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa6';
import {
  SiExpress,
  SiFramer,
  SiGreensock,
  SiJavascript,
  SiMongoose,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiRedux,
  SiSass,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { Container } from '../../../shared/components/Container';
import { Reveal } from '../../../shared/components/Reveal';
import { skills } from '../data/skills';

const skillIcons: Record<string, IconType> = {
  React: FaReact,
  'Next.js': SiNextdotjs,
  JavaScript: SiJavascript,
  HTML5: FaHtml5,
  Redux: SiRedux,
  'Node.js': FaNodeJs,
  'Express.js': SiExpress,
  'REST API': FaCode,
  JWT: FaKey,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Mongoose: SiMongoose,
  'Tailwind CSS': SiTailwindcss,
  SCSS: SiSass,
  Bootstrap: FaBootstrap,
  CSS3: FaCss3Alt,
  GSAP: SiGreensock,
  'Framer Motion': SiFramer,
  Git: FaGitAlt,
  GitHub: FaGithub,
  'VS Code': VscVscode,
  Vercel: SiVercel,
  Netlify: SiNetlify,
};

const groupNotes: Record<string, string> = {
  Frontend: 'Interfaces, component systems and client-side state that stay predictable as the app grows.',
  Backend: 'APIs, authentication and server logic structured to be extended, not rewritten.',
  Database: 'Schemas, queries and data models that keep the product honest.',
  Styling: 'Responsive systems in Tailwind, SCSS and hand-written CSS.',
  Motion: 'Scroll-driven stories and interactions that earn their place.',
  Tools: 'Version control, editor and deployment workflows I use every day.',
};

const groups = Object.entries(skills);
const technologyCount = new Set(groups.flatMap(([, items]) => items)).size;

export const SkillsStack = () => (
  <section id="skills" className="scroll-mt-24 pb-20 pt-28 md:pb-24 md:pt-32">
    <Container>
      <div className="grid gap-8 border-b border-border pb-8 md:grid-cols-12 md:items-end md:pb-10">
        <div className="md:col-span-8">
          <p className="font-mono text-[11px] tracking-[0.12em] text-primary">
            Skills
          </p>
          <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-[0.9] tracking-tight md:text-7xl">
            Tools I build with
          </h1>
        </div>
        <p className="max-w-sm leading-relaxed text-font-muted md:col-span-4 md:pb-2">
          A working stack, not a checklist. These are the tools I reach for when
          a product has to ship.
        </p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
        <Reveal as="aside" className="md:col-span-4" y={24}>
          <div className="lg:sticky lg:top-28">
            <dl className="border-t border-border">
              <div className="flex items-baseline justify-between gap-4 border-b border-border py-3">
                <dt className="font-mono text-[10px] tracking-[0.12em] text-font-light">
                  Technologies
                </dt>
                <dd className="text-sm text-font">{technologyCount}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-border py-3">
                <dt className="font-mono text-[10px] tracking-[0.12em] text-font-light">
                  Areas
                </dt>
                <dd className="text-sm text-font">{groups.length}</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="font-mono text-[10px] tracking-[0.12em] text-font-light">
                  Core stack
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-font">
                  React, Next.js, Node.js, Express.js, MongoDB
                </dd>
              </div>
            </dl>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-font-muted">
              I prefer a small stack used well over a long list used once. Every
              tool here has shipped in a project.
            </p>

            <Link
              to="/projects"
              className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-primary underline-offset-4 hover:underline"
            >
              See them in the work
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 md:col-span-8">
          {groups.map(([group, items], index) => (
            <Reveal
              as="section"
              key={group}
              delay={Math.min(index * 0.04, 0.16)}
              y={20}
              className="bento-card rounded-2xl p-6 md:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-7 items-center justify-center rounded-md border border-primary/25 bg-accent-soft font-mono text-[10px] font-semibold tabular-nums text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    {group}
                  </h2>
                </div>
                <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[10px] tabular-nums tracking-[0.1em] text-font-light">
                  {items.length} tools
                </span>
              </div>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-font-muted">
                {groupNotes[group]}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => {
                  const Icon = skillIcons[item];

                  return (
                    <li
                      key={item}
                      className="group inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-1.5 text-sm text-font transition-all duration-150 hover:border-primary/50 hover:bg-accent-soft"
                    >
                      {Icon ? (
                        <Icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-font-muted transition-colors duration-150 group-hover:text-primary"
                        />
                      ) : null}
                      {item}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Container>
  </section>
);
