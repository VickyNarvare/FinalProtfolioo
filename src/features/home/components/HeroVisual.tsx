import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { projects } from '../../projects/data/projects';
import { skills } from '../../skills/data/skills';

type TabId = 'profile' | 'stack' | 'shipped';

const tabs: { id: TabId; label: string }[] = [
  { id: 'profile', label: 'profile.ts' },
  { id: 'stack', label: 'stack.json' },
  { id: 'shipped', label: 'shipped.log' },
];

const totalTools = new Set(Object.values(skills).flat()).size;

const Key = ({ children }: { children: string }) => (
  <span className="text-secondary-accent">{children}</span>
);
const Str = ({ children }: { children: string }) => (
  <span className="text-primary">{children}</span>
);
const Punc = ({ children }: { children: string }) => (
  <span className="text-font-light">{children}</span>
);
const Num = ({ children }: { children: number | string }) => (
  <span className="text-font">{children}</span>
);

export const HeroVisual = () => {
  const [active, setActive] = useState<TabId>('profile');

  return (
    <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none">
      {/* Subtle dual-tone ambient glow halo behind the visual card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-secondary-accent/20 blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-background-card/90 shadow-2xl shadow-black/25 backdrop-blur-md">
        {/* Window chrome + interactive tabs */}
        <div className="flex items-center justify-between gap-3 border-b border-border bg-background-secondary/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-font-light/35" />
            <span className="size-2.5 rounded-full bg-font-light/35" />
            <span className="size-2.5 rounded-full bg-primary/80" />
          </div>

          <div
            role="tablist"
            aria-label="Developer snapshot tabs"
            className="flex items-center gap-1"
          >
            {tabs.map((tab) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(tab.id)}
                  className={`relative isolate cursor-pointer rounded-md px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] transition-colors duration-150 ${
                    selected
                      ? 'font-medium text-primary'
                      : 'text-font-light hover:text-font'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hero-tab-bg"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-md border border-primary/25 bg-accent-soft"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Code body */}
        <div className="min-h-[250px] p-5 font-mono text-[12.5px] leading-[1.8] sm:p-6">
          <AnimatePresence mode="wait">
            {active === 'profile' && (
              <motion.pre
                key="profile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-x-auto text-font-muted"
              >
                <code>
                  <Key>export const</Key> <span className="text-font">developer</span>{' '}
                  <Punc>=</Punc> <Punc>{'{'}</Punc>
                  {'\n'}
                  {'  '}name<Punc>:</Punc> <Str>&apos;Vicky Narvare&apos;</Str>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}role<Punc>:</Punc> <Str>&apos;Full-Stack MERN&apos;</Str>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}base<Punc>:</Punc> <Str>&apos;Indore, India&apos;</Str>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}education<Punc>:</Punc> <Str>&apos;MCA @ DAVV&apos;</Str>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}shipped<Punc>:</Punc> <Num>{projects.length}</Num>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}tools<Punc>:</Punc> <Num>{totalTools}</Num>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}openToWork<Punc>:</Punc> <Key>true</Key>
                  <Punc>,</Punc>
                  {'\n'}
                  <Punc>{'}'}</Punc>
                  <Punc>;</Punc>
                </code>
              </motion.pre>
            )}

            {active === 'stack' && (
              <motion.pre
                key="stack"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-x-auto text-font-muted"
              >
                <code>
                  <Punc>{'{'}</Punc>
                  {'\n'}
                  {'  '}<Key>&quot;frontend&quot;</Key>
                  <Punc>:</Punc> <Punc>[</Punc>
                  <Str>&quot;React&quot;</Str>
                  <Punc>,</Punc> <Str>&quot;Next.js&quot;</Str>
                  <Punc>]</Punc>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}<Key>&quot;backend&quot;</Key>
                  <Punc>:</Punc> <Punc>[</Punc>
                  <Str>&quot;Node.js&quot;</Str>
                  <Punc>,</Punc> <Str>&quot;Express&quot;</Str>
                  <Punc>]</Punc>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}<Key>&quot;database&quot;</Key>
                  <Punc>:</Punc> <Punc>[</Punc>
                  <Str>&quot;MongoDB&quot;</Str>
                  <Punc>,</Punc> <Str>&quot;MySQL&quot;</Str>
                  <Punc>]</Punc>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}<Key>&quot;styling&quot;</Key>
                  <Punc>:</Punc> <Punc>[</Punc>
                  <Str>&quot;Tailwind&quot;</Str>
                  <Punc>,</Punc> <Str>&quot;SCSS&quot;</Str>
                  <Punc>]</Punc>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}<Key>&quot;motion&quot;</Key>
                  <Punc>:</Punc> <Punc>[</Punc>
                  <Str>&quot;GSAP&quot;</Str>
                  <Punc>,</Punc> <Str>&quot;Framer Motion&quot;</Str>
                  <Punc>]</Punc>
                  <Punc>,</Punc>
                  {'\n'}
                  {'  '}<Key>&quot;deploy&quot;</Key>
                  <Punc>:</Punc> <Punc>[</Punc>
                  <Str>&quot;Vercel&quot;</Str>
                  <Punc>,</Punc> <Str>&quot;Netlify&quot;</Str>
                  <Punc>]</Punc>
                  {'\n'}
                  <Punc>{'}'}</Punc>
                </code>
              </motion.pre>
            )}

            {active === 'shipped' && (
              <motion.div
                key="shipped"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-2.5"
              >
                <p className="text-[11px] text-font-light">
                  $ ls projects/ --live
                </p>
                <ul className="space-y-2 pt-1">
                  {projects.map((p, idx) => (
                    <li
                      key={p.slug}
                      className="flex items-center justify-between gap-3 rounded-lg border border-border/70 bg-background/60 px-3 py-1.5 text-[11.5px]"
                    >
                      <span className="truncate text-font">
                        <span className="mr-2 text-primary">
                          0{idx + 1}
                        </span>
                        {p.name}
                      </span>
                      <span className="shrink-0 text-[10px] text-secondary-accent">
                        live
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer telemetry bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background-secondary/50 px-4 py-2.5 font-mono text-[10px] tracking-[0.08em] text-font-light">
          <span className="inline-flex items-center gap-2 text-font-muted">
            <span
              aria-hidden="true"
              className="status-dot size-1.5 rounded-full bg-primary"
            />
            Ready for new projects
          </span>
          <span className="tabular-nums text-primary">
            reply &lt;= 24h
          </span>
        </div>
      </div>
    </div>
  );
};
