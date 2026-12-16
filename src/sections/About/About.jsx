import { GraduationCap, MapPin, User, Award, Calendar, Building } from 'lucide-react';
import { personalData } from '../../data/personal';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/Badge';

export function About() {
  const details = [
    { icon: User, label: 'Full Name', value: personalData.name },
    { icon: GraduationCap, label: 'Degree', value: personalData.degree },
    { icon: Building, label: 'College', value: `${personalData.college} (${personalData.university})` },
    { icon: Award, label: 'CGPA', value: personalData.cgpa },
    { icon: Calendar, label: 'Graduation', value: personalData.graduationYear },
    { icon: MapPin, label: 'Location', value: personalData.location },
  ];

  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Get To Know Me"
        title="About"
        highlight="Me"
        subtitle="Focused on building practical, user-friendly software and mastering core computer science fundamentals."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-7 shadow-sm backdrop-blur-md lg:col-span-7">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Who Am I?
          </h3>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {personalData.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-7 border-t border-slate-200/80 dark:border-slate-800 pt-5">
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Areas of Interest
            </h4>
            <div className="flex flex-wrap gap-2">
              {personalData.areasOfInterest.map((interest) => (
                <Badge key={interest} variant="primary">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          {details.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-4 backdrop-blur-md transition-colors hover:border-indigo-500/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
