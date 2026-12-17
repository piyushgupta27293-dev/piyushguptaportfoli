import { Github, Linkedin, Code2, Mail, Terminal } from 'lucide-react';
import { socialLinks } from '../../data/socialLinks';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  gfg: Terminal,
  mail: Mail,
};

export function SocialLinks({ size = 'md', showLabels = false }) {
  const sizeClass =
    size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks.map((item) => {
        const Icon = iconMap[item.icon] || Code2;
        return (
          <a
            key={item.name}
            href={item.url}
            target={item.url.startsWith('mailto:') ? undefined : '_blank'}
            rel={item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={item.name}
            title={item.name}
            className={`group inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 transition-all hover:-translate-y-0.5 hover:border-indigo-500/60 hover:text-indigo-600 dark:hover:text-cyan-300 ${
              showLabels ? 'px-3.5 py-2 text-xs font-medium' : sizeClass
            }`}
          >
            <Icon className="h-4 w-4 transition-transform group-hover:scale-110" />
            {showLabels && <span>{item.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
