import { Sparkles } from 'lucide-react';
import { Badge } from '../ui/Badge';

export function AchievementCard({ achievement }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
          <Sparkles className="h-4 w-4" />
        </div>
        <Badge variant="primary">{achievement.tag}</Badge>
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
        {achievement.title}
      </h3>
      <p className="mt-1 font-mono text-xs text-indigo-600 dark:text-cyan-300">
        {achievement.subtitle}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {achievement.description}
      </p>
    </div>
  );
}
