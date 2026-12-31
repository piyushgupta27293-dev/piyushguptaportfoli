import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 'lofi',
    name: 'Lo-Fi Chill Beat',
    bpm: 78,
    // Cmin9 -> Abmaj7 -> Fm9 -> G7sus4
    chords: [
      { root: 130.81, notes: [261.63, 311.13, 392.0, 466.16, 587.33] },
      { root: 103.83, notes: [207.65, 261.63, 311.13, 392.0] },
      { root: 87.31, notes: [174.61, 207.65, 261.63, 311.13, 392.0] },
      { root: 98.0, notes: [196.0, 261.63, 293.66, 349.23] },
    ],
    melody: [587.33, 523.25, 466.16, 392.0, 466.16, 523.25, 392.0, 311.13],
    hasDrums: true,
    padWave: 'triangle',
  },
  {
    id: 'synthwave',
    name: 'Midnight Synth',
    bpm: 92,
    // Am -> F -> C -> G
    chords: [
      { root: 110.0, notes: [220.0, 261.63, 329.63, 440.0] },
      { root: 87.31, notes: [174.61, 220.0, 261.63, 349.23] },
      { root: 130.81, notes: [261.63, 329.63, 392.0, 523.25] },
      { root: 98.0, notes: [196.0, 246.94, 293.66, 392.0] },
    ],
    melody: [440.0, 523.25, 659.25, 523.25, 587.33, 523.25, 493.88, 392.0],
    hasDrums: true,
    padWave: 'sawtooth',
  },
  {
    id: 'piano',
    name: 'Dreamy Ambient',
    bpm: 68,
    // Dmaj7 -> Bm7 -> Gmaj7 -> A6
    chords: [
      { root: 146.83, notes: [293.66, 369.99, 440.0, 554.37] },
      { root: 123.47, notes: [246.94, 293.66, 369.99, 440.0] },
      { root: 98.0, notes: [196.0, 246.94, 293.66, 369.99] },
      { root: 110.0, notes: [220.0, 277.18, 329.63, 369.99] },
    ],
    melody: [554.37, 587.33, 659.25, 587.33, 554.37, 440.0, 493.88, 440.0],
    hasDrums: false,
    padWave: 'sine',
  },
];

function triggerKick(ctx, dest, time) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(125, time);
  osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);

  gain.gain.setValueAtTime(0.45, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);

  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + 0.3);
}

function triggerSoftSnare(ctx, dest, time) {
  const bufferSize = Math.floor(ctx.sampleRate * 0.12);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1400, time);
  filter.Q.setValueAtTime(0.9, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.14, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  noise.start(time);
}

function triggerHiHat(ctx, dest, time) {
  const bufferSize = Math.floor(ctx.sampleRate * 0.04);
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(6500, time);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.055, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.04);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  noise.start(time);
}

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [trackIndex, setTrackIndex] = useState(0);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const trackIndexRef = useRef(0);

  useEffect(() => {
    trackIndexRef.current = trackIndex;
  }, [trackIndex]);

  const stopEngine = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === 'running') {
      ctxRef.current.suspend().catch(() => {});
    }
  };

  const playStep = (ctx, masterGain) => {
    const track = TRACKS[trackIndexRef.current];
    const step = stepRef.current;
    const now = ctx.currentTime;
    const eighthSec = 60 / track.bpm / 2;

    // 8 eighth-notes per bar; change chord every 2 bars (16 steps)
    if (step % 16 === 0) {
      const chordIdx = Math.floor(step / 16) % track.chords.length;
      const chord = track.chords[chordIdx];

      // Warm sub-bass on root
      const bass = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(chord.root, now);
      bassGain.gain.setValueAtTime(0.001, now);
      bassGain.gain.linearRampToValueAtTime(0.24, now + 0.06);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + eighthSec * 15);
      bass.connect(bassGain);
      bassGain.connect(masterGain);
      bass.start(now);
      bass.stop(now + eighthSec * 15.5);

      // Warm Rhodes / Pad chord
      chord.notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = track.padWave;
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(track.id === 'synthwave' ? 900 : 720, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(track.id === 'synthwave' ? 0.04 : 0.065, now + 0.15);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + eighthSec * 15.5);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);
        osc.start(now);
        osc.stop(now + eighthSec * 16);
      });
    }

    // Gentle melodic pluck on off-beats
    if (step % 2 === 0 && (step % 4 === 0 || step % 8 === 6)) {
      const noteFreq = track.melody[(step / 2) % track.melody.length];
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + eighthSec * 3.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + eighthSec * 3.6);
    }

    // Lo-Fi / Synthwave drum groove
    if (track.hasDrums) {
      const barStep = step % 8;
      if (barStep === 0 || barStep === 3 || barStep === 5) {
        triggerKick(ctx, masterGain, now);
      }
      if (barStep === 2 || barStep === 6) {
        triggerSoftSnare(ctx, masterGain, now);
      }
      triggerHiHat(ctx, masterGain, now);
    }

    stepRef.current += 1;
  };

  const startEngine = async (selectedIdx = trackIndexRef.current) => {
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

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const eighthMs = (60 / TRACKS[selectedIdx].bpm / 2) * 1000;
    playStep(ctxRef.current, masterGainRef.current);
    timerRef.current = setInterval(() => {
      if (ctxRef.current && masterGainRef.current) {
        playStep(ctxRef.current, masterGainRef.current);
      }
    }, eighthMs);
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
      stopEngine();
      setIsPlaying(false);
    } else {
      await startEngine();
      setIsPlaying(true);
    }
  };

  const nextTrack = async () => {
    const nextIdx = (trackIndex + 1) % TRACKS.length;
    setTrackIndex(nextIdx);
    trackIndexRef.current = nextIdx;
    stepRef.current = 0;
    if (isPlaying) {
      await startEngine(nextIdx);
    }
  };

  const currentTrack = TRACKS[trackIndex];

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full border border-blue-400/35 bg-white/90 dark:bg-[#051029]/90 px-3 py-2 shadow-[0_0_24px_rgba(56,189,248,0.25)] backdrop-blur-xl transition-all hover:border-cyan-400/70">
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
            {currentTrack.name}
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
        onClick={nextTrack}
        title="Switch track"
        aria-label="Next track"
        className="rounded-full p-1 text-slate-500 hover:text-cyan-400 dark:text-slate-300"
      >
        <SkipForward className="h-3.5 w-3.5" />
      </button>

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
        max="0.9"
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
