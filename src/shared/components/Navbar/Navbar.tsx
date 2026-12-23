import { useCallback, useEffect, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { LuArrowUpRight, LuMenu, LuX } from 'react-icons/lu';
import { Link } from 'react-router';

import { ScrollProgress } from '../ScrollProgress';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import NavLinks from './NavLinks';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'border-border bg-background/90 shadow-[0_8px_30px_-24px_rgba(0,0,0,0.45)] backdrop-blur-lg'
          : 'border-border/50 bg-background/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-350 items-center justify-between gap-4 px-5 md:px-10">
        {/* Left */}
        <div className="flex min-w-0 items-center gap-3 lg:gap-6">
          <Logo />
          <div className="hidden h-5 w-px bg-border lg:block" />
          <NavLinks />
        </div>

        {/* Right */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeToggle />

          <a
            href="https://github.com/VickyNarvare"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 items-center gap-2 rounded-lg px-3 font-mono text-[11px] font-medium tracking-[0.08em] text-font-muted transition-colors duration-150 hover:bg-background-secondary hover:text-font md:flex"
          >
            <FaGithub size={15} />
            GitHub
          </a>

          <Link
            to="/contact"
            className="group hidden h-9 items-center gap-1.5 rounded-lg bg-primary px-4 font-mono text-[11px] font-semibold tracking-[0.08em] text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-px hover:bg-primary-dark sm:flex"
          >
            Let&apos;s talk
            <LuArrowUpRight
              aria-hidden="true"
              size={15}
              className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          <button
            ref={menuButtonRef}
            onClick={() => setMobileOpen((previous) => !previous)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background-card text-font-muted transition-colors duration-150 hover:border-primary/50 hover:text-primary lg:hidden"
          >
            {mobileOpen ? <LuX size={17} /> : <LuMenu size={17} />}
          </button>
        </div>
      </div>

      <ScrollProgress />

      <MobileMenu
        open={mobileOpen}
        onClose={closeMenu}
        triggerRef={menuButtonRef}
      />
    </header>
  );
};

export default Navbar;
