import { useEffect, useState } from 'react';
import { ArrowRight, Download, MapPin, Sparkles, Terminal } from 'lucide-react';
import { personalData } from '../../data/personal';
import { Button } from '../../components/common/Button';
import { SocialLinks } from '../../components/common/SocialLinks';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {personalData.availability}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 bg-clip-text text-transparent">
              {personalData.name}
            </span>
          </h1>

          <div className="mt-4 flex items-center gap-2.5 font-mono text-base font-medium text-indigo-600 dark:text-cyan-300 sm:text-xl">
            <Terminal className="h-5 w-5 shrink-0" />
            <span key={roleIndex} className="animate-fade-in-up">
              {personalData.roles[roleIndex]}
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
            {personalData.tagline}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin className="h-4 w-4 text-indigo-500" />
            <span>{personalData.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="#projects" size="lg" variant="primary">
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </Button>

            <Button href="#contact" size="lg" variant="outline">
              Contact Me
            </Button>

            <Button
              href={personalData.resumeUrl}
              download="Piyush_Gupta_Professional_Resume_Final.pdf"
              size="lg"
              variant="outline"
            >
              <Download className="h-4 w-4" />
              Download CV
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Connect:
            </span>
            <SocialLinks showLabels />
          </div>
        </div>

        {/* Right Profile Card */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-cyan-400 opacity-30 blur-2xl animate-pulse-slow" />

            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/80 p-3 shadow-2xl backdrop-blur-xl">
              <div className="relative h-80 w-72 overflow-hidden rounded-2xl sm:h-96 sm:w-80">
                <img
                  src={personalData.profileImage}
                  alt={`${personalData.name} profile`}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4 text-white">
                  <p className="font-display text-lg font-bold">{personalData.name}</p>
                  <p className="text-xs text-cyan-300">
                    {personalData.degree} • {personalData.college}
                  </p>
                </div>
              </div>
            </div>

            <div className="animate-float absolute -bottom-4 -left-4 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/95 px-4 py-2.5 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  Java &bull; JDBC &bull; MySQL &bull; React
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {personalData.stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/50 p-5 text-center backdrop-blur-md"
          >
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
