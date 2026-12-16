import { ExternalLink, Code2, Github, Linkedin } from 'lucide-react';
import { codingProfiles } from '../../data/socialLinks';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/Badge';

const profileIcons = {
  GitHub: Github,
  LeetCode: Code2,
  LinkedIn: Linkedin,
};

export function CodingProfiles() {
  return (
    <section id="profiles" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Online Presence"
        title="Coding &"
        highlight="Developer Profiles"
        subtitle="Explore my code repositories, DSA practice on LeetCode, and professional updates."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {codingProfiles.map((profile) => {
          const Icon = profileIcons[profile.platform] || Code2;
          return (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/50 hover:shadow-xl"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${profile.color} text-white shadow-md`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {profile.platform}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-indigo-600 dark:text-cyan-300">
                  {profile.username}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {profile.description}
                </p>
              </div>

              <div className="mt-5 pt-2">
                <Badge variant="primary">{profile.highlight}</Badge>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
