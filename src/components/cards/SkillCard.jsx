import { Code2, Cpu, Database, Globe, Layers, Terminal } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';

const iconMap = {
  Code2,
  Globe,
  Database,
  Cpu,
  Terminal,
  Layers,
};

export function SkillCard({ category }) {
  const Icon = iconMap[category.icon] || Code2;

  return (
    <div className="group rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5">
      <div className="mb-5 flex items-center gap-3">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${category.accent} text-white shadow-md`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          {category.title}
        </h3>
      </div>

      <div className="space-y-3.5">
        {category.skills.map((skill) => (
          <ProgressBar
            key={skill.name}
            label={skill.name}
            value={skill.level}
            accent={category.accent}
          />
        ))}
      </div>
    </div>
  );
}
