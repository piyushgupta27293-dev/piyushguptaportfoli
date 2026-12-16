import { ArrowUpRight, FolderGit2, Github } from 'lucide-react';
import { Badge } from '../ui/Badge';

export function ProjectCard({ project, onSelect }) {
  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10">
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accent} opacity-75 transition-opacity group-hover:opacity-100`}
      />

      <div>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-cyan-300">
              <FolderGit2 className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs font-semibold text-slate-400">
              {project.number}
            </span>
          </div>
          <Badge variant="primary">{project.category}</Badge>
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-cyan-300">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 dark:border-slate-800/80 pt-4">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-cyan-300 hover:underline"
        >
          View Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <Github className="h-4 w-4" />
          <span>Code</span>
        </a>
      </div>
    </article>
  );
}
