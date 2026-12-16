import { Award, Calendar, Building2 } from 'lucide-react';
import { Badge } from '../ui/Badge';

export function CertificateCard({ certificate }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg">
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-300">
            <Award className="h-4 w-4" />
          </span>
          <Badge variant={certificate.featured ? 'accent' : 'default'}>
            {certificate.category}
          </Badge>
        </div>

        <h3 className="font-display text-base font-bold leading-snug text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300">
          {certificate.title}
        </h3>

        <div className="mt-2.5 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <Building2 className="h-3.5 w-3.5 shrink-0 text-indigo-500" />
          <span>{certificate.issuer}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 dark:border-slate-800/80 pt-3 text-xs">
        <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <Calendar className="h-3.5 w-3.5" />
          {certificate.date}
        </span>
        <span className="font-medium text-indigo-600 dark:text-cyan-300">
          {certificate.credential}
        </span>
      </div>
    </div>
  );
}
