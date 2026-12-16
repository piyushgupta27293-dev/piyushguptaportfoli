export function SectionTitle({ eyebrow, title, highlight, subtitle }) {
  return (
    <div className="mb-12 text-center">
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-indigo-600 dark:text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400" />
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
