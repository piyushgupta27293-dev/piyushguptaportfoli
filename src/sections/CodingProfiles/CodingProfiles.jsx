import { ExternalLink, Code2, Github, Linkedin, Terminal, RefreshCw } from 'lucide-react';
import { codingProfiles } from '../../data/socialLinks';
import { useCodingStats } from '../../hooks/useCodingStats';
import { SectionTitle } from '../../components/common/SectionTitle';
import { Badge } from '../../components/ui/Badge';

const profileIcons = {
  GitHub: Github,
  LeetCode: Code2,
  GeeksforGeeks: Terminal,
  LinkedIn: Linkedin,
};

export function CodingProfiles() {
  const { stats, isRefreshing, refresh } = useCodingStats();

  const formattedDate = stats?.lastUpdated
    ? new Date(stats.lastUpdated).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Today';

  return (
    <section id="profiles" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Online Presence"
        title="Coding &"
        highlight="Developer Profiles"
        subtitle="Explore my repositories, daily-updated LeetCode & GeeksforGeeks problem-solving stats, and professional updates."
      />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/70 dark:bg-slate-900/50 px-5 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            LeetCode &amp; GeeksforGeeks stats sync automatically every 24h &bull; Last synced:{' '}
            <strong className="text-slate-900 dark:text-white">{formattedDate}</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={refresh}
          disabled={isRefreshing}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-cyan-300 disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Syncing...' : 'Refresh Stats'}
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {codingProfiles.map((profile) => {
          const Icon = profileIcons[profile.platform] || Code2;
          const isGitHub = profile.id === 'github';
          const isLeetCode = profile.id === 'leetcode';
          const isGfg = profile.id === 'geeksforgeeks';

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

                {isGitHub && stats?.github && (
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 p-3 text-xs">
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Repositories</p>
                      <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {stats.github.publicRepos}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Followers</p>
                      <p className="font-mono font-semibold text-sky-600 dark:text-cyan-300">
                        {stats.github.followers}
                      </p>
                    </div>
                  </div>
                )}

                {isLeetCode && stats?.leetcode && (
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 p-3 text-xs">
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Solved</p>
                      <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {stats.leetcode.totalSolved}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">E / M / H</p>
                      <p className="font-mono font-semibold text-amber-600 dark:text-amber-300">
                        {stats.leetcode.easySolved}/{stats.leetcode.mediumSolved}/{stats.leetcode.hardSolved}
                      </p>
                    </div>
                  </div>
                )}

                {isGfg && stats?.geeksforgeeks && (
                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 p-3 text-xs">
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Problems</p>
                      <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {stats.geeksforgeeks.totalSolved}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">Coding Score</p>
                      <p className="font-mono font-semibold text-emerald-600 dark:text-emerald-300">
                        {stats.geeksforgeeks.codingScore}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-5 pt-2">
                <Badge variant={profile.hasLiveStats ? 'success' : 'primary'}>
                  {profile.highlight}
                </Badge>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
