import { ArrowUp } from 'lucide-react';
import { useScroll } from '../../hooks/useScroll';

export function ScrollToTop() {
  const { isScrolled } = useScroll(360);

  if (!isScrolled) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-cyan-300 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:border-indigo-500 hover:text-indigo-500"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
