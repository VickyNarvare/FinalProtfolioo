import { LuArrowUpRight } from 'react-icons/lu';
import { Button } from '../../shared/components/Button';
import { Container } from '../../shared/components/Container';
import { CopyEmailButton } from '../../shared/components/CopyEmailButton';
import { Reveal } from '../../shared/components/Reveal';
import { contact } from '../../shared/data/site';

export const ContactBand = () => (
  <section className="relative overflow-hidden border-y border-border bg-background-secondary">
    {/* Subtle top dual-tone accent line */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/55 to-transparent"
    />
    {/* Dual-tone ambient mesh glows */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/14 blur-3xl"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-secondary-accent/14 blur-3xl"
    />

    <Container className="relative grid gap-10 py-16 md:grid-cols-12 md:items-end md:py-24">
      <Reveal as="div" className="md:col-span-7">
        <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
          <span aria-hidden="true" className="h-px w-6 bg-gradient-to-r from-primary to-secondary-accent" />
          Next step
        </p>
        <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-[0.95] tracking-[-0.025em] md:text-6xl">
          Have something that{' '}
          <span className="text-gradient">needs building?</span>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-font-muted">
          Send a short brief — what you are making, who it is for, and when it
          needs to be live. I reply within 24 hours.
        </p>
      </Reveal>

      <Reveal
        as="div"
        delay={0.08}
        className="flex flex-col items-start gap-3.5 md:col-span-5 md:items-end"
      >
        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <Button href="/contact" variant="solid" className="group">
            Start a conversation
            <LuArrowUpRight
              aria-hidden="true"
              size={15}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Button>
          <CopyEmailButton email={contact.email} label="Copy email" />
        </div>
        <a
          href={`mailto:${contact.email}`}
          className="font-mono text-[11px] tracking-[0.06em] text-font-muted underline decoration-border underline-offset-4 transition-colors duration-150 hover:text-primary hover:decoration-primary"
        >
          {contact.email}
        </a>
      </Reveal>
    </Container>
  </section>
);
