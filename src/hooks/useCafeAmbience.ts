import { useEffect, useRef, useState } from 'react';

/**
 * Synthesizes soft warm cafe rain/brown-noise ambience via Web Audio API
 * without external audio assets that can fail or block.
 */
export function useCafeAmbience() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggle = () => {
    if (isPlaying) {
      if (gainRef.current && ctxRef.current) {
        gainRef.current.gain.setTargetAtTime(0.0001, ctxRef.current.currentTime, 0.25);
        window.setTimeout(() => {
          ctxRef.current?.suspend();
        }, 300);
      }
      setIsPlaying(false);
      return;
    }

    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const bufferSize = ctx.sampleRate * 3;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        // Warm brown-ish noise (soft coffeehouse rain feel)
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 1.8;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 460;

        const masterGain = ctx.createGain();
        masterGain.gain.value = 0.001;

        noise.connect(filter);
        filter.connect(masterGain);
        masterGain.connect(ctx.destination);
        noise.start(0);

        ctxRef.current = ctx;
        gainRef.current = masterGain;
      }

      if (ctxRef.current.state === 'suspended') {
        void ctxRef.current.resume();
      }
      if (gainRef.current) {
        gainRef.current.gain.setTargetAtTime(0.14, ctxRef.current.currentTime, 0.4);
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return { isPlaying, toggle };
}
