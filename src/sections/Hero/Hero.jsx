import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Download,
  FolderGit2,
  GraduationCap,
  MapPin,
  Terminal,
  Trophy,
} from 'lucide-react';
import { personalData } from '../../data/personal';
import { Button } from '../../components/common/Button';
import { SocialLinks } from '../../components/common/SocialLinks';

const statIcons = [GraduationCap, FolderGit2, Award, Briefcase];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalData.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Content */}
        <div className="animate-fade-in-up lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {personalData.availability}
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="animate-gradient-text bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(56,189,248,0.35)]">
              {personalData.name}
            </span>
          </h1>

          <div className="mt-4 flex items-center gap-2.5 font-mono text-base font-medium text-indigo-600 dark:text-sky-300 sm:text-xl">
            <Terminal className="h-5 w-5 shrink-0 text-cyan-400" />
            <span key={roleIndex} className="animate-fade-in-up inline-flex items-center">
              {personalData.roles[roleIndex]}
              <span className="animate-caret ml-1 inline-block h-5 w-0.5 bg-cyan-400" />
            </span>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300/90 sm:text-lg">
            {personalData.tagline}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-300/80">
            <MapPin className="h-4 w-4 text-sky-400" />
            <span>{personalData.location}</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button href="#projects" size="lg" variant="primary" className="group">
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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

        {/* Right Profile Card with Electric-Blue Neon Glow & 3D Tilt */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div
            className="relative p-1"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{ perspective: '1000px' }}
          >
            {/* Electric-blue cosmic aura */}
            <div className="animate-pulse-slow absolute -inset-5 rounded-[2rem] bg-gradient-to-tr from-blue-600 via-cyan-400 to-indigo-600 opacity-40 blur-2xl" />

            {/* Top-right floating achievement pill */}
            <div className="animate-float-delayed absolute -top-5 right-2 z-20 rounded-full border border-blue-400/35 bg-white/95 dark:bg-[#051029]/90 px-3.5 py-1.5 shadow-[0_0_20px_rgba(56,189,248,0.25)] backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  3x Intern &bull; 18+ Certs
                </span>
              </div>
            </div>

            {/* Neon-blue rotating border halo */}
            <div
              className="relative overflow-hidden rounded-3xl p-[2px] shadow-[0_0_40px_rgba(56,189,248,0.35)] transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
            >
              <div
                className="animate-spin-slow absolute -inset-12 opacity-90"
                style={{
                  background:
                    'conic-gradient(from 0deg, #38bdf8, #3b82f6, #818cf8, #22d3ee, #38bdf8)',
                }}
              />

              <div className="relative overflow-hidden rounded-[22px] bg-white/95 dark:bg-[#050d21]/90 p-2.5 backdrop-blur-xl">
                <div className="group relative h-80 w-72 overflow-hidden rounded-2xl sm:h-96 sm:w-80">
                  <img
                    src={personalData.profileImage}
                    alt={`${personalData.name} profile`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle hover shine sweep */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-transparent p-4 pb-6 text-white">
                    <p className="font-display text-lg font-bold">{personalData.name}</p>
                    <p className="text-xs text-sky-300">
                      {personalData.degree} • {personalData.college}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom floating tech stack pill */}
            <div className="animate-float-slow absolute -bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/40 bg-white/95 dark:bg-[#051029]/95 px-4 py-2 shadow-[0_0_24px_rgba(56,189,248,0.3)] backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4 text-cyan-400" />
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  Java &bull; JDBC &bull; MySQL &bull; React
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip with Glowing Icons */}
      <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {personalData.stats.map((stat, idx) => {
          const StatIcon = statIcons[idx] || Award;
          return (
            <div
              key={stat.label}
              className="group rounded-2xl border border-slate-200 dark:border-blue-400/25 bg-white/75 dark:bg-[#06112a]/65 p-5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(56,189,248,0.2)]"
            >
              <div className="mx-auto mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-500 dark:text-cyan-300 transition-transform duration-300 group-hover:scale-110">
                <StatIcon className="h-5 w-5" />
              </div>
              <p className="font-display text-2xl font-bold text-slate-900 dark:text-white transition-colors group-hover:text-sky-500 dark:group-hover:text-cyan-300 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-300/80">
                {stat.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
