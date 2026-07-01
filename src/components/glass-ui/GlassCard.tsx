import React, { useRef, useState, useEffect, useId } from 'react';
import { gsap } from 'gsap';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // e.g. "rgba(197, 160, 89, 0.15)"
  hoverGlowColor?: string; // e.g. "rgba(197, 160, 89, 0.3)"
  enableTilt?: boolean;
  enableWarp?: boolean; // Liquid bending on hover
  warpIntensity?: number; // scale of displacement
  shineInterval?: number; // ms between light passing sweeps (0 to disable)
  onClick?: () => void;
  id?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glowColor = 'rgba(255, 255, 255, 0.05)',
  hoverGlowColor = 'rgba(197, 160, 89, 0.12)',
  enableTilt = true,
  enableWarp = true,
  warpIntensity = 25,
  shineInterval = 6000,
  onClick,
  id,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  
  // SVG Filter element refs
  const filterId = `liquid-warp-${useId().replace(/:/g, '-')}`;
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);

  const [isHovered, setIsHovered] = useState(false);

  // GSAP animation for liquid bending (warp)
  useEffect(() => {
    if (!enableWarp || !turbRef.current || !dispRef.current) return;

    // Set initial values
    gsap.set(turbRef.current, { attr: { baseFrequency: '0.0 0.0' } });
    gsap.set(dispRef.current, { attr: { scale: 0 } });

    const tl = gsap.timeline({ paused: true });

    // Animate to warped state, then wiggle gently, then return
    tl.to(dispRef.current, {
      attr: { scale: warpIntensity },
      duration: 0.25,
      ease: 'power1.out',
    })
    .to(turbRef.current, {
      attr: { baseFrequency: '0.04 0.02' },
      duration: 0.25,
      ease: 'power1.out',
    }, 0)
    // Settle to a subtle organic wavy state
    .to(dispRef.current, {
      attr: { scale: warpIntensity * 0.4 },
      duration: 0.4,
      ease: 'power2.out',
    })
    .to(turbRef.current, {
      attr: { baseFrequency: '0.02 0.01' },
      duration: 0.4,
      ease: 'power2.out',
    }, '-=0.4');

    if (isHovered) {
      tl.play();
    } else {
      gsap.to(dispRef.current, {
        attr: { scale: 0 },
        duration: 0.5,
        ease: 'power2.inOut',
      });
      gsap.to(turbRef.current, {
        attr: { baseFrequency: '0.0 0.0' },
        duration: 0.5,
        ease: 'power2.inOut',
      });
    }

    return () => {
      tl.kill();
    };
  }, [isHovered, enableWarp, warpIntensity]);

  // Mouse move effect: tracking cursor for 3D tilt and radial glowing backlight
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element

    // 1. Update glowing cursor highlight
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 150, // center of the glow circle (300px width)
        y: y - 150,
        duration: 0.2,
        ease: 'power2.out',
      });
    }

    // 2. Interactive 3D Tilt Effect
    if (enableTilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 8; // Max 8 degrees Y axis
      const rotateX = -((y - centerY) / centerY) * 8; // Max 8 degrees X axis

      gsap.to(cardRef.current, {
        rotateY,
        rotateX,
        transformPerspective: 1000,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        background: `radial-gradient(circle, ${hoverGlowColor} 0%, transparent 70%)`,
        opacity: 1,
        duration: 0.4,
      });
    }
    // Scale up card slightly on hover and increase box shadow
    gsap.to(cardRef.current, {
      scale: 1.02,
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6), 0 0 25px rgba(197, 160, 89, 0.15)',
      borderColor: 'rgba(197, 160, 89, 0.25)',
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
        opacity: 0.3,
        duration: 0.6,
      });
    }
    // Reset 3D tilt and scale
    gsap.to(cardRef.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.5), 0 0 0px rgba(0, 0, 0, 0)',
      borderColor: 'rgba(255, 255, 255, 0.08)',
      duration: 0.6,
      ease: 'power2.out',
    });
  };

  // Automated shine sweep interval
  useEffect(() => {
    if (shineInterval <= 0 || !shineRef.current) return;

    const triggerShine = () => {
      if (!shineRef.current) return;
      gsap.fromTo(shineRef.current, 
        { x: '-150%' },
        { 
          x: '150%', 
          duration: 1.6, 
          ease: 'power2.inOut',
        }
      );
    };

    // Run first shine shortly after load
    const initialTimeout = setTimeout(triggerShine, 1500);

    const interval = setInterval(triggerShine, shineInterval);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [shineInterval]);

  // Triggers shine sweep on manual click as well
  const handleCardClick = () => {
    if (shineRef.current) {
      gsap.fromTo(shineRef.current, 
        { x: '-150%' },
        { 
          x: '150%', 
          duration: 1.2, 
          ease: 'power2.inOut',
        }
      );
    }
    if (onClick) onClick();
  };

  return (
    <>
      {/* SVG Liquid Displacement Filter specific to this Card instance */}
      {enableWarp && (
        <svg className="absolute w-0 h-0 pointer-events-none select-none" aria-hidden="true">
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0 0"
                numOctaves="3"
                result="noise"
                seed={Math.floor(Math.random() * 100)}
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Interactive Liquid Glass Card Body */}
      <div
        id={id}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleCardClick}
        style={{
          filter: enableWarp ? `url(#${filterId})` : 'none',
          willChange: 'transform, filter',
          transformStyle: 'preserve-3d',
        }}
        className={`relative rounded-3xl bg-white/[0.02] border border-white/8 backdrop-blur-2xl shadow-2xl p-6 overflow-hidden transition-colors duration-300 ${className}`}
      >
        {/* Deep background layered texture */}
        <div className="absolute inset-0 bg-radial-gradient from-white/[0.01] to-transparent pointer-events-none" />

        {/* Dynamic Glowing follow-mouse glow bubble */}
        <div
          ref={glowRef}
          style={{
            width: '300px',
            height: '300px',
            background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
            opacity: 0.3,
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            position: 'absolute',
            top: 0,
            left: 0,
            willChange: 'transform',
          }}
        />

        {/* Soft glowing line: diagonal sweeping shine */}
        <div
          ref={shineRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '60%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08) 50%, transparent)',
            transform: 'skewX(-25deg)',
            pointerEvents: 'none',
            transformOrigin: 'top left',
            mixBlendMode: 'overlay',
            willChange: 'transform',
          }}
          className="absolute top-0 left-0"
        />

        {/* Secondary Inner Border highlight to capture Awwwards Glass look */}
        <div className="absolute inset-[1px] rounded-[23px] border border-white/[0.04] pointer-events-none mix-blend-overlay" />

        {/* Content Wrapper to avoid raw visual clipping on tilt */}
        <div style={{ transform: 'translateZ(20px)' }} className="relative h-full w-full z-10 flex flex-col justify-between">
          {children}
        </div>
      </div>
    </>
  );
};
