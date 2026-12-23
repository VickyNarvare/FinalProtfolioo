import { LuMoon, LuSun } from 'react-icons/lu';
import { useTheme } from '../../../context/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="group flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background-card text-font-muted transition-all duration-200 hover:border-primary/50 hover:bg-accent-soft hover:text-primary sm:h-9 sm:w-9"
    >
      {dark ? (
        <LuSun
          size={16}
          className="transition-transform duration-300 group-hover:rotate-45"
        />
      ) : (
        <LuMoon
          size={16}
          className="transition-transform duration-300 group-hover:-rotate-12"
        />
      )}
    </button>
  );
};

export default ThemeToggle;
