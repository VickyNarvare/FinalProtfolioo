import type { IconType } from 'react-icons';
import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa6';
import {
  SiExpress,
  SiFramer,
  SiGreensock,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si';

const items: { label: string; icon: IconType }[] = [
  { label: 'React', icon: FaReact },
  { label: 'Next.js', icon: SiNextdotjs },
  { label: 'JavaScript', icon: SiJavascript },
  { label: 'Node.js', icon: FaNodeJs },
  { label: 'Express.js', icon: SiExpress },
  { label: 'MongoDB', icon: SiMongodb },
  { label: 'MySQL', icon: SiMysql },
  { label: 'Redux', icon: SiRedux },
  { label: 'Tailwind CSS', icon: SiTailwindcss },
  { label: 'Framer Motion', icon: SiFramer },
  { label: 'GSAP', icon: SiGreensock },
  { label: 'HTML5', icon: FaHtml5 },
  { label: 'CSS3', icon: FaCss3Alt },
  { label: 'Git', icon: FaGitAlt },
  { label: 'GitHub', icon: FaGithub },
  { label: 'Vercel', icon: SiVercel },
];

export const TechMarquee = () => (
  <div
    aria-label="Core technology stack"
    className="border-y border-border/80 bg-background-secondary/45 py-5"
  >
    <div className="marquee-mask overflow-hidden">
      <div className="marquee-track items-center gap-3 pr-3">
        {[...items, ...items].map(({ label, icon: Icon }, index) => (
          <span
            key={`${label}-${index}`}
            aria-hidden={index >= items.length}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-background-card px-4 py-2 font-mono text-[11px] tracking-[0.06em] text-font-muted transition-colors duration-150 hover:border-primary/50 hover:text-font"
          >
            <Icon aria-hidden="true" className="size-3.5 text-primary" />
            {label}
          </span>
        ))}
      </div>
    </div>
  </div>
);
