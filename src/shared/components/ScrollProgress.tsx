import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/**
 * Razor-thin scroll progress bar anchored to the bottom of the fixed navbar.
 * Uses transform: scaleX only so it stays on the compositor with zero CLS.
 */
export const ScrollProgress = () => {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-primary via-secondary-accent to-primary-dark"
    />
  );
};
