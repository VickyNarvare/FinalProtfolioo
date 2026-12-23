import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router';
import { navigation } from './Navigation';

const NavLinks = () => {
  const { pathname } = useLocation();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {navigation.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== '/' && pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            to={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`relative isolate flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-[12px] tracking-[0.04em] transition-colors duration-150 ${
              isActive
                ? 'font-medium text-primary'
                : 'text-font-muted hover:text-font'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="nav-active-pill"
                aria-hidden="true"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg border border-primary/25 bg-accent-soft"
              />
            )}
            {isActive && (
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-primary"
              />
            )}
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default NavLinks;
