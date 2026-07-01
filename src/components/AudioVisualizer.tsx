import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isActive: boolean;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const heightsRef = useRef<number[]>([]);
  const targetHeightsRef = useRef<number[]>([]);

  const numBars = 10;
  const barWidth = 2;
  const gap = 2;

  // Initialize bars heights
  useEffect(() => {
    heightsRef.current = Array(numBars).fill(2);
    targetHeightsRef.current = Array(numBars).fill(2);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Device Pixel Ratio scaling for absolute crispness
    const dpr = window.devicePixelRatio || 1;
    const displayWidth = numBars * (barWidth + gap) - gap;
    const displayHeight = 16;
    
    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    canvas.style.width = `${displayWidth}px`;
    canvas.style.height = `${displayHeight}px`;
    ctx.scale(dpr, dpr);

    let frameCount = 0;

    const render = () => {
      ctx.clearRect(0, 0, displayWidth, displayHeight);
      frameCount++;

      for (let i = 0; i < numBars; i++) {
        // Calculate target heights
        if (isActive) {
          // Complex waveform compounding: sin + cos + noise jitter
          const phaseOffset = i * 0.7;
          const w1 = Math.sin(frameCount * 0.12 + phaseOffset) * 5;
          const w2 = Math.cos(frameCount * 0.07 - phaseOffset * 0.5) * 3;
          const jitter = Math.random() * 2.5;
          
          // Combine and scale to canvas bounds
          const calculated = 8 + w1 + w2 + jitter;
          targetHeightsRef.current[i] = Math.max(1.5, Math.min(displayHeight, calculated));
        } else {
          // Smooth decay to minimal resting state
          targetHeightsRef.current[i] = 1.5;
        }

        // Lerp factor (0.18 for smooth, natural momentum inertia)
        heightsRef.current[i] += (targetHeightsRef.current[i] - heightsRef.current[i]) * 0.18;

        const barHeight = heightsRef.current[i];
        const x = i * (barWidth + gap);
        const y = displayHeight - barHeight;

        // Premium gold gradient
        const gradient = ctx.createLinearGradient(x, y, x, displayHeight);
        gradient.addColorStop(0, '#fbf8f3'); // Cream top highlight
        gradient.addColorStop(0.4, '#c5a059'); // Gold body
        gradient.addColorStop(1, '#a17e41'); // Bronze-gold anchor

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isActive]);

  return (
    <div className="flex items-center justify-center bg-white/5 border border-white/5 px-2.5 py-1.5 rounded-full h-7 select-none">
      <canvas 
        ref={canvasRef} 
        className="opacity-85"
        aria-label="Audio frequency simulation graph"
      />
    </div>
  );
};

export default AudioVisualizer;
