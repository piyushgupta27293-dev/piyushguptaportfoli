import { Briefcase, Calendar } from 'lucide-react';
import { experiences } from '../../data/experience';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/Badge';

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Professional Experience"
        title="Internships &"
        highlight="Experience"
        subtitle="Hands-on industry exposure through virtual and remote software development internships."
      />

      <div className="mx-auto max-w-4xl space-y-6">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md transition-all hover:border-indigo-500/40"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white shadow-md">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-indigo-600 dark:text-cyan-300">
                    {exp.company} &bull; {exp.type}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant={exp.status === 'Upcoming' ? 'success' : 'primary'}>
                  {exp.status}
                </Badge>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <Calendar className="h-3.5 w-3.5" />
                  {exp.period}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {exp.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {exp.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
