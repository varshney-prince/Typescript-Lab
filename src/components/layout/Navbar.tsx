import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BookOpen, Boxes, Code2, GitBranch, Menu, Monitor, Moon, Sparkles, Sun, Trophy, X } from 'lucide-react';
import { useProgressStore } from '@/store/progressStore';
import { useSettingsStore, type ThemeMode } from '@/store/settingsStore';
import { levelFromXp } from '@/lib/gamification';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const navItems = [
  { to: '/learn', label: 'Learn', Icon: BookOpen },
  { to: '/patterns', label: 'Patterns', Icon: Boxes },
  { to: '/git', label: 'Git', Icon: GitBranch },
  { to: '/playground', label: 'Playground', Icon: Code2 },
  { to: '/achievements', label: 'Achievements', Icon: Trophy },
];

const nextTheme: Record<ThemeMode, ThemeMode> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
};

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="TypeScript Lab home">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-600 font-mono text-sm font-bold text-white shadow-lg shadow-brand-600/30">
        TS
      </span>
      <span className="hidden text-sm font-semibold tracking-tight text-slate-900 sm:block dark:text-white">
        TypeScript <span className="text-brand-500">Lab</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const xp = useProgressStore((state) => state.xp);
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const level = levelFromXp(xp);

  const ThemeIcon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition',
      isActive
        ? 'bg-brand-500/10 text-brand-700 dark:text-brand-300'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white',
    );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={navLinkClass}
              aria-label={item.label}
              title={item.label}
            >
              <item.Icon className="h-4 w-4" />
              <span className="hidden lg:inline">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/achievements"
            className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-white/60 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-brand-400/50 hover:text-brand-600 lg:flex dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            title="Your level and XP"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-500" />
            <span className="font-semibold">Lvl {level}</span>
            <span className="text-slate-400">·</span>
            <span>{xp} XP</span>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(nextTheme[theme])}
            aria-label={`Theme: ${theme}. Click to switch.`}
            title={`Theme: ${theme}`}
          >
            <ThemeIcon className="h-4.5 w-4.5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen ? (
        <nav className="border-t border-slate-200/70 px-4 py-3 md:hidden dark:border-white/10">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                <item.Icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/achievements"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
              onClick={() => setMobileOpen(false)}
            >
              <Trophy className="h-4 w-4" />
              Level {level} · {xp} XP
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
