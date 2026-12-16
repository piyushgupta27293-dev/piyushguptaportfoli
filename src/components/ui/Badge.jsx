import { classNames } from '../../utils/helpers';

export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default:
      'border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300',
    primary:
      'border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
    accent:
      'border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    success:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  };

  return (
    <span
      className={classNames(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
