import { useState } from 'react';
import { Menu, Moon, Sun, X, FileText } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useScroll } from '../../hooks/useScroll';
import { NAV_LINKS } from '../../utils/constants';
import { personalData } from '../../data/personal';
import { Button } from '../common/Button';
import { Sidebar } from './Sidebar';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isScrolled } = useScroll(20);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#070b14]/85 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-sm font-bold text-white shadow-md shadow-indigo-500/20">
              {personalData.initials}
            </span>
            <span>
              {personalData.name}
              <span className="text-cyan-400">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-slate-200/60 dark:hover:bg-slate-800/70 hover:text-indigo-600 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 transition-colors hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-cyan-300"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="hidden sm:block">
              <Button
                href={personalData.resumeUrl}
                target="_blank"
                size="sm"
                variant="primary"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <Sidebar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
