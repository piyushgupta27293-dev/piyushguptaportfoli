import { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollToTop } from '../common/ScrollToTop';
import { BackgroundMusic } from '../common/BackgroundMusic';
import cosmicBg from '../../assets/images/backgrounds/cosmic-horizon.jpg';

export function Layout({ children }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Top Scroll Progress Bar */}
      <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Fixed Cosmic Space & Mountain Horizon Background (Dark Mode) + Light Mode Fallback */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Dark mode cosmic image */}
        <div
          className="hidden dark:block absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${cosmicBg})` }}
        />
        {/* Readability vignette + subtle blue atmospheric tint */}
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#020614]/65 via-[#02081a]/45 to-[#020614]/85" />
        <div className="hidden dark:block absolute inset-0 bg-gradient-to-r from-[#020614]/70 via-transparent to-[#020614]/35" />

        {/* Subtle animated twinkling starlight overlay */}
        <div
          className="hidden dark:block absolute inset-0 opacity-35 animate-pulse-slow"
          style={{
            backgroundImage:
              'radial-gradient(1.5px 1.5px at 20% 30%, #e0f2fe, transparent), radial-gradient(1px 1px at 45% 18%, #bae6fd, transparent), radial-gradient(1.5px 1.5px at 72% 24%, #ffffff, transparent), radial-gradient(1px 1px at 84% 48%, #7dd3fc, transparent), radial-gradient(1.5px 1.5px at 12% 65%, #ffffff, transparent)',
          }}
        />

        {/* Light mode ambient glow */}
        <div className="dark:hidden absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="dark:hidden absolute right-0 top-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
      </div>

      <Navbar />
      <main>{children}</main>
      <Footer />
      <BackgroundMusic />
      <ScrollToTop />
    </div>
  );
}
