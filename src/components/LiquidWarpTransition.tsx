import React, { useImperativeHandle, forwardRef, useRef, useState } from 'react';
import { gsap } from 'gsap';

export interface LiquidWarpTransitionHandle {
  trigger: (targetScrollY: number, onPeak: () => void) => void;
}

export const LiquidWarpTransition = forwardRef<LiquidWarpTransitionHandle, {}>((_, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const goldPathRef = useRef<SVGPathElement>(null);
  const darkPathRef = useRef<SVGPathElement>(null);
  const noiseRef = useRef<any>(null);
  const displacementRef = useRef<any>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const [isActive, setIsActive] = useState(false);

  // Path data definitions for GSAP morphing (identical structure, 5 points)
  const pathOpen = "M -25 0 L -25 100 L -5 100 Q 15 50, -5 0 Z";
  const pathClosed = "M -25 0 L -25 100 L 125 100 Q 145 50, 125 0 Z";
  const pathExit = "M 105 0 L 105 100 L 125 100 Q 145 50, 125 0 Z";

  useImperativeHandle(ref, () => ({
    trigger: (targetScrollY: number, onPeak: () => void) => {
      if (isActive) return;
      setIsActive(true);

      const container = containerRef.current;
      const goldPath = goldPathRef.current;
      const darkPath = darkPathRef.current;
      const noise = noiseRef.current;
      const displacement = displacementRef.current;
      const text = textRef.current;

      if (!container || !goldPath || !darkPath || !displacement || !noise) {
        // Fallback if elements not fully mounted
        window.scrollTo({ top: targetScrollY, behavior: 'instant' as any });
        onPeak();
        setIsActive(false);
        return;
      }

      // 1. Force setup and activate stage
      gsap.killTweensOf([container, goldPath, darkPath, displacement, noise, text]);
      
      gsap.set(container, { display: 'block', opacity: 1, pointerEvents: 'auto' });
      gsap.set(text, { opacity: 0, scale: 0.85 });
      
      // Reset path shapes
      gsap.set(goldPath, { attr: { d: pathOpen } });
      gsap.set(darkPath, { attr: { d: pathOpen } });

      // Apply the SVG displacement filter to the main content container
      gsap.set("#warp-content-wrapper", { filter: "url(#liquid-warp-filter)" });

      // 2. Timeline Orchestration
      const tl = gsap.timeline({
        onComplete: () => {
          // Clear styles for smooth normal browsing
          gsap.set(container, { display: 'none', pointerEvents: 'none' });
          gsap.set("#warp-content-wrapper", { clearProps: "filter" });
          setIsActive(false);
        }
      });

      // Step A: Animate the warp scale UP (Melt / Liquefy screen)
      tl.to(displacement, {
        attr: { scale: 160 },
        duration: 0.5,
        ease: "power2.in"
      }, 0);

      // Step B: Shimmer the noise base frequency
      tl.to(noise, {
        attr: { baseFrequency: "0.035" },
        duration: 0.5,
        ease: "power1.inOut"
      }, 0);

      // Step C: Sweep Gold Path (Accent Ribbon)
      tl.to(goldPath, {
        attr: { d: pathClosed },
        duration: 0.6,
        ease: "power3.in"
      }, 0);

      // Step D: Sweep Obsidian Path (Dark Glass Cover) - slightly staggered
      tl.to(darkPath, {
        attr: { d: pathClosed },
        duration: 0.6,
        ease: "power3.inOut"
      }, 0.08);

      // Step E: Fade in coordinate transmission text in the center
      tl.to(text, {
        opacity: 0.85,
        scale: 1,
        duration: 0.35,
        ease: "power2.out"
      }, 0.35);

      // Step F: THE PEAK MOMENT (0.5 seconds in) - execute instant jump!
      tl.add(() => {
        // Instantaneous scroll position update
        window.scrollTo({
          top: targetScrollY,
          behavior: 'instant' as any
        });
        
        // Execute the react-side active index updates
        onPeak();
      }, 0.52);

      // Step G: Stun hold text
      tl.to(text, {
        opacity: 0,
        scale: 1.1,
        duration: 0.25,
        delay: 0.1,
        ease: "power2.in"
      });

      // Step H: Morph Gold Path out to the right
      tl.to(goldPath, {
        attr: { d: pathExit },
        duration: 0.6,
        ease: "power3.out"
      }, "+=0.05");

      // Step I: Morph Obsidian Path out to the right
      tl.to(darkPath, {
        attr: { d: pathExit },
        duration: 0.6,
        ease: "power3.inOut"
      }, "<");

      // Step J: Recover scale back to normal (0)
      tl.to(displacement, {
        attr: { scale: 0 },
        duration: 0.7,
        ease: "power2.out"
      }, "-=0.5");

      tl.to(noise, {
        attr: { baseFrequency: "0.015" },
        duration: 0.7,
        ease: "power2.out"
      }, "<");
    }
  }));

  return (
    <>
      {/* 1. Global Liquid Warp Filter Definition */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="liquid-warp-filter" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence 
              ref={noiseRef}
              type="fractalNoise" 
              baseFrequency="0.015" 
              numOctaves="3" 
              result="noise" 
            />
            <feDisplacementMap 
              ref={displacementRef}
              in="SourceGraphic" 
              in2="noise" 
              scale="0" 
              xChannelSelector="R" 
              yChannelSelector="G" 
            />
          </filter>
        </defs>
      </svg>

      {/* 2. Full-Screen Liquid Curtains */}
      <div
        ref={containerRef}
        id="liquid-warp-transition-overlay"
        className="fixed inset-0 w-screen h-screen z-[9999] hidden pointer-events-none select-none"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* Layer 1: Gold Fluid Ribbon */}
          <path
            ref={goldPathRef}
            fill="#c5a059"
            opacity="0.95"
            d={pathOpen}
          />
          {/* Layer 2: Obsidian Mirror */}
          <path
            ref={darkPathRef}
            fill="#050505"
            opacity="1"
            d={pathOpen}
          />
        </svg>

        {/* Cinematic Transmission Text Indicator */}
        <div 
          ref={textRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 pointer-events-none"
        >
          <div className="px-6 py-4 bg-[#0d0d0d]/80 border border-[#c5a059]/25 rounded-xl backdrop-blur-xl max-w-sm space-y-2 shadow-2xl shadow-black/80">
            <div className="text-[10px] font-mono tracking-[0.3em] text-[#c5a059] uppercase animate-pulse">
              TRANSITING SPATIAL DOCK
            </div>
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#c5a059]/40 to-transparent" />
            <div className="text-[9px] font-mono text-[#ece6d9]/60 uppercase tracking-widest">
              Reconfiguring Grid Matrix
            </div>
          </div>
        </div>
      </div>
    </>
  );
});

LiquidWarpTransition.displayName = "LiquidWarpTransition";
export default LiquidWarpTransition;
