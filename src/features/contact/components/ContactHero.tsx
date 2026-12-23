import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import { LuArrowUpRight, LuMail } from 'react-icons/lu';
import { Container } from '../../../shared/components/Container';
import { CopyEmailButton } from '../../../shared/components/CopyEmailButton';
import { Reveal } from '../../../shared/components/Reveal';
import { contact } from '../../../shared/data/site';

const details = [
  { label: 'Based in', value: 'Indore, India — working worldwide' },
  { label: 'Availability', value: 'Freelance & full-time' },
  { label: 'Response', value: 'Within 24 hours' },
  {
    label: 'Best for',
    value: 'Full-stack apps, business sites, frontend & API work',
  },
];

type Channel = {
  title: string;
  subtitle: string;
  href: string;
  icon: IconType;
};

const channels: Channel[] = [
  {
    title: 'WhatsApp',
    subtitle: 'Fastest for quick questions',
    href: contact.whatsapp,
    icon: FaWhatsapp,
  },
  {
    title: 'LinkedIn',
    subtitle: 'Connect professionally',
    href: contact.linkedin,
    icon: FaLinkedinIn,
  },
  {
    title: 'GitHub',
    subtitle: 'Explore my code',
    href: contact.github,
    icon: FaGithub,
  },
];

export const ContactHero = () => (
  <section id="contact" className="scroll-mt-24 pb-20 pt-28 md:pb-24 md:pt-32">
    <Container>
      <div className="grid gap-8 border-b border-border pb-8 md:grid-cols-12 md:items-end md:pb-10">
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.12em] text-primary">
            Contact
          </p>
          <h1 className="mt-3 text-[clamp(3.5rem,14vw,10rem)] font-semibold leading-[0.82] tracking-tight">
            Let&apos;s talk
          </h1>
        </div>
        <p className="max-w-md text-lg leading-relaxed text-font-muted md:col-span-5 md:pb-3">
          Tell me what you are building, what is in the way and when it needs to
          be live. I reply within 24 hours with an honest read on scope and a
          clear next step.
        </p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-12 lg:gap-16">
        <Reveal as="div" className="min-w-0 md:col-span-5">
          <dl className="border-t border-border">
            {details.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-b border-border py-4 text-sm"
              >
                <dt className="font-mono text-[10px] tracking-[0.12em] text-font-light">
                  {item.label}
                </dt>
                <dd className="text-font">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-font-muted">
            I read every message myself. A short brief is enough to start the
            conversation.
          </p>
        </Reveal>

        <Reveal as="div" delay={0.08} className="min-w-0 md:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.12em] text-primary">
            Start with email
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="group mt-3 flex items-baseline justify-between gap-4 border-b border-border pb-5"
          >
            <span className="min-w-0 text-[clamp(1rem,4.6vw,1.125rem)] font-semibold tracking-tight transition-colors duration-150 [overflow-wrap:anywhere] group-hover:text-primary sm:text-2xl lg:text-3xl">
              {contact.email}
            </span>
            <LuArrowUpRight
              aria-hidden="true"
              size={18}
              className="shrink-0 text-font-light transition-[transform,color] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            />
          </a>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <CopyEmailButton email={contact.email} label="Copy email address" />
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-border bg-background-card px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-font-muted transition-colors duration-150 hover:border-primary/50 hover:bg-accent-soft hover:text-primary"
            >
              <LuMail aria-hidden="true" size={14} />
              Open mail app
            </a>
          </div>
          <p className="mt-3 text-sm text-font-muted">
            The most reliable way to reach me. Include the goal, scope and any
            deadline you have in mind.
          </p>

          <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.12em] text-font-light">
            Elsewhere
          </p>
          <div className="mt-3 grid gap-3">
            {channels.map(({ title, subtitle, href, icon: Icon }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-card group flex items-center gap-4 rounded-xl px-4 py-3.5"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-font-muted transition-colors duration-150 group-hover:border-primary/50 group-hover:bg-accent-soft group-hover:text-primary">
                  <Icon aria-hidden="true" className="text-base" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-font transition-colors duration-150 group-hover:text-primary">
                    {title}
                  </span>
                  <span className="block text-sm text-font-muted">
                    {subtitle}
                  </span>
                </span>
                <LuArrowUpRight
                  aria-hidden="true"
                  size={16}
                  className="shrink-0 text-font-light transition-[transform,color] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Container>
  </section>
);
