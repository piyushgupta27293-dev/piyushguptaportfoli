import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

// Warm cosmic lo-fi chord progression (Hz): Fmaj7 -> G6 -> Em7 -> Am9
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [196.0, 246.94, 293.66, 329.63], // G6
  [164.81, 196.0, 246.94, 293.66], // Em7
  [220.0, 261.63, 329.63, 392.0],  // Am7
];

const ARP_NOTES = [523.25, 659.25, 587.33, 493.88, 523.25, 659.25, 783.99, 659.25];

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.35);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);

  const stopAudioEngine = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend().catch(() => {});
    }
  };

  const playStep = (ctx, masterGain) => {
    const step = stepRef.current;
    const now = ctx.currentTime;

    // Play warm pad chord every 4 steps (every ~4 seconds)
    if (step % 4 === 0) {
      const chordIndex = Math.floor(step / 4) % CHORDS.length;
      const chord = CHORDS[chordIndex];

      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(650, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 0.9);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.1);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + 4.2);
      });
    }

    // Soft bell-like cosmic arpeggio note on each step (~1s)
    const arpFreq = ARP_NOTES[step % ARP_NOTES.length];
    const arpOsc = ctx.createOscillator();
    const arpFilter = ctx.createBiquadFilter();
    const arpGain = ctx.createGain();

    arpOsc.type = 'triangle';
    arpOsc.frequency.setValueAtTime(arpFreq, now);

    arpFilter.type = 'lowpass';
    arpFilter.frequency.setValueAtTime(1100, now);

    arpGain.gain.setValueAtTime(0.0001, now);
    arpGain.gain.linearRampToValueAtTime(0.045, now + 0.08);
    arpGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    arpOsc.connect(arpFilter);
    arpFilter.connect(arpGain);
    arpGain.connect(masterGain);

    arpOsc.start(now);
    arpOsc.stop(now + 1.2);

    stepRef.current += 1;
  };

  const startAudioEngine = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : volume;
      masterGain.connect(ctx.destination);
      ctxRef.current = ctx;
      masterGainRef.current = masterGain;
    }

    if (ctxRef.current.state === 'suspended') {
      await ctxRef.current.resume();
    }

    if (!timerRef.current) {
      playStep(ctxRef.current, masterGainRef.current);
      timerRef.current = setInterval(() => {
        if (ctxRef.current && masterGainRef.current) {
          playStep(ctxRef.current, masterGainRef.current);
        }
      }, 1000);
    }
  };

  useEffect(() => {
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        isMuted ? 0 : volume,
        ctxRef.current.currentTime,
        0.08
      );
    }
  }, [volume, isMuted]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const togglePlay = async () => {
    if (isPlaying) {
      stopAudioEngine();
      setIsPlaying(false);
    } else {
      await startAudioEngine();
      setIsPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-white/90 dark:bg-[#051029]/90 px-3.5 py-2 shadow-[0_0_24px_rgba(56,189,248,0.22)] backdrop-blur-xl transition-all hover:border-cyan-400/70">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white shadow-md transition-transform hover:scale-105 active:scale-95"
      >
        {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
      </button>

      <div className="flex items-center gap-2 pr-1">
        <Music className="h-3.5 w-3.5 text-cyan-400" />
        <div className="hidden sm:block">
          <p className="text-[11px] font-semibold leading-none text-slate-800 dark:text-slate-100">
            Cosmic Vibe
          </p>
          <p className="mt-0.5 text-[10px] leading-none text-slate-500 dark:text-sky-300/80">
            {isPlaying ? 'Playing' : 'Tap to play'}
          </p>
        </div>

        {/* Equalizer bars */}
        <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
          <span
            className={`w-0.5 rounded-full bg-cyan-400 transition-all ${
              isPlaying ? 'h-3.5 animate-pulse' : 'h-1.5 opacity-50'
            }`}
          />
          <span
            className={`w-0.5 rounded-full bg-blue-400 transition-all ${
              isPlaying ? 'h-2 animate-bounce' : 'h-1 opacity-50'
            }`}
          />
          <span
            className={`w-0.5 rounded-full bg-cyan-300 transition-all ${
              isPlaying ? 'h-3 animate-pulse' : 'h-2 opacity-50'
            }`}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsMuted((prev) => !prev)}
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}
        className="rounded-full p-1 text-slate-500 hover:text-cyan-400 dark:text-slate-300"
      >
        {isMuted || volume === 0 ? (
          <VolumeX className="h-3.5 w-3.5" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" />
        )}
      </button>

      <input
        type="range"
        min="0"
        max="0.8"
        step="0.05"
        value={isMuted ? 0 : volume}
        onChange={(e) => {
          const val = parseFloat(e.target.value);
          setVolume(val);
          if (val > 0 && isMuted) setIsMuted(false);
        }}
        aria-label="Music volume"
        className="hidden w-14 accent-cyan-400 md:block"
      />
    </div>
  );
}
