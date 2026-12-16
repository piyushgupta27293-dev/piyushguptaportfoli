import { GraduationCap } from 'lucide-react';
import { educationList } from '../../data/education';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/Badge';

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Academic Background"
        title="My"
        highlight="Education"
        subtitle="Consistent academic track record in Computer Science & Engineering fundamentals."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {educationList.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:border-indigo-500/40"
          >
            <div>
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-300">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <Badge variant="accent">{edu.period}</Badge>
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-cyan-300">
                {edu.institution}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                {edu.board}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {edu.highlight}
              </p>
            </div>

            <div className="mt-5 border-t border-slate-200/80 dark:border-slate-800 pt-3">
              <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {edu.result}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
