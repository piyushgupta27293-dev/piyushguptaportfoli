import { personalData } from '../../data/personal';
import { SocialLinks } from '../common/SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/50 dark:bg-[#060911]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <a
            href="#home"
            className="font-display text-lg font-bold text-slate-900 dark:text-white"
          >
            {personalData.name}
            <span className="text-cyan-400">.</span>
          </a>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            CSIT Undergraduate • Java & Full-Stack Developer • Bhopal, India
          </p>
        </div>

        <SocialLinks size="sm" />

        <p className="text-xs text-slate-500 dark:text-slate-400">
          © {year} {personalData.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
