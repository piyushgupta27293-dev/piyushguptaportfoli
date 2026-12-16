import { X, FileText } from 'lucide-react';
import { NAV_LINKS } from '../../utils/constants';
import { personalData } from '../../data/personal';
import { Button } from '../common/Button';
import { SocialLinks } from '../common/SocialLinks';

export function Sidebar({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside className="fixed right-0 top-0 flex h-full w-72 flex-col justify-between border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0b1120] p-6 shadow-2xl">
        <div>
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {personalData.name}
              <span className="text-cyan-400">.</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={onClose}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6">
            <Button
              href={personalData.resumeUrl}
              target="_blank"
              className="w-full"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </Button>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
          <SocialLinks size="sm" />
        </div>
      </aside>
    </div>
  );
}
