import { classNames } from '../../utils/helpers';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  download,
  target,
  rel,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 active:scale-[0.98]';

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 text-white shadow-[0_0_24px_rgba(56,189,248,0.38)] hover:shadow-[0_0_32px_rgba(56,189,248,0.6)] hover:brightness-110',
    outline:
      'border border-slate-300 dark:border-blue-400/30 bg-white/75 dark:bg-[#06112a]/65 text-slate-800 dark:text-slate-100 hover:border-cyan-400/80 hover:text-indigo-600 dark:hover:text-cyan-300 backdrop-blur-md',
    ghost:
      'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/70',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const classes = classNames(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
