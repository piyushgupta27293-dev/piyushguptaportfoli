import { CheckCircle2 } from 'lucide-react';
import { achievements, coreStrengths } from '../../data/achievements';
import { SectionTitle } from '../../components/common/SectionTitle';
import { AchievementCard } from '../../components/cards/AchievementCard';

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Milestones & Qualities"
        title="Achievements &"
        highlight="Core Strengths"
        subtitle="Key internship selections, academic milestones, and personal strengths."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((item) => (
          <AchievementCard key={item.id} achievement={item} />
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-7 backdrop-blur-md">
        <h3 className="mb-5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Core Personal Strengths
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {coreStrengths.map((strength) => (
            <div
              key={strength.name}
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/40 p-4"
            >
              <div className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-500" />
                <span className="text-sm">{strength.name}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {strength.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
