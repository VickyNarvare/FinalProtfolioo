import { Link } from 'react-router';
import { LuArrowUp } from 'react-icons/lu';
import { Container } from '../shared/components/Container';
import { navigation } from '../shared/components/Navbar/Navigation';
import { contact } from '../shared/data/site';

const socials = [
  { label: 'GitHub', href: contact.github },
  { label: 'LinkedIn', href: contact.linkedin },
  { label: 'WhatsApp', href: contact.whatsapp },
];

export const Footer = () => (
  <footer className="border-t border-border bg-background-secondary/40 py-14">
    <Container>
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-md border border-primary/30 bg-background-card font-heading text-[11px] font-semibold tracking-tight text-font"
            >
              V<span className="text-gradient">N</span>
            </span>
            <p className="font-heading text-xl font-semibold tracking-[-0.02em]">
              Vicky Narvare
            </p>
          </div>
          <p className="mt-3 text-sm text-font-muted">
            Full-stack developer building for the web · Indore, India
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background-card px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-font-muted">
            <span
              aria-hidden="true"
              className="status-dot size-1.5 rounded-full bg-primary"
            />
            Available for freelance &amp; full-time
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap content-start gap-x-6 gap-y-3 md:col-span-4 md:justify-center"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="font-mono text-[11px] tracking-[0.1em] text-font-muted transition-colors duration-150 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:col-span-4 md:text-right">
          <a
            href={`mailto:${contact.email}`}
            className="inline-block break-all font-heading text-base font-semibold text-font transition-colors duration-150 hover:text-primary md:text-lg"
          >
            {contact.email}
          </a>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.1em] text-font-muted md:justify-end">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-150 hover:text-primary"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 font-mono text-[10px] tracking-[0.12em] text-font-light">
        <p>© 2026 Vicky Narvare</p>
        <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        <a
          href="#main"
          className="group inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-primary"
        >
          Back to top
          <LuArrowUp
            aria-hidden="true"
            size={14}
            className="transition-transform duration-150 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </Container>
  </footer>
);
