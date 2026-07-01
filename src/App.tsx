import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { 
  Sparkles, ArrowDown, Compass, Mail, Phone, ShieldCheck, 
  Layers, Cpu, Monitor, Zap, MessageSquare, ArrowRight, Award,
  ChevronDown, Volume2, VolumeX
} from 'lucide-react';

import { OpeningAnimation } from './components/OpeningAnimation';
import { ThreeCanvas } from './components/ThreeCanvas';
import { GlassNavbar } from './components/glass-ui/GlassNavbar';
import { CinematicJourney } from './components/CinematicJourney';
import { LiquidWarpTransition, LiquidWarpTransitionHandle } from './components/LiquidWarpTransition';
import { AudioVisualizer } from './components/AudioVisualizer';
import { useLanguage } from './lib/LanguageContext';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [introComplete, setIntroComplete] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);
  const [soundActive, setSoundActive] = useState<boolean>(false);
  const warpRef = useRef<LiquidWarpTransitionHandle>(null);
  
  // Custom states for FPS Counter and Clock coordinates
  const [fps, setFps] = useState<number>(90);
  const [currentTime, setCurrentTime] = useState<string>('');

  // 1. Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (!introComplete) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      gestureOrientation: 'vertical',
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [introComplete]);

  // 2. Real-time Clock Coordinate & Dynamic FPS Simulation
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    // Simulating stable Awwwards-level FPS engine status
    const fpsInterval = setInterval(() => {
      setFps(Math.floor(Math.random() * 5) + 86); // fluctuates between 86 and 90 FPS
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(fpsInterval);
    };
  }, []);

  const [activeNavId, setActiveNavId] = useState<string>('hero');

  const navItems = [
    { label: t('nav_showcase'), id: 'showcase' },
    { label: t('nav_glasslab'), id: 'liquid-glass-system' },
    { label: t('nav_portfolio'), id: 'portfolio' },
    { label: t('nav_contact'), id: 'contact' },
  ];

  // 3. Sync Scroll Progress to Active Section Index
  useEffect(() => {
    if (!introComplete) return;
    const totalSections = 12; // 12 slides in CinematicJourney
    const rawIndex = scrollProgress * (totalSections - 1);
    const idx = Math.max(0, Math.min(totalSections - 1, Math.round(rawIndex)));
    setActiveSectionIndex(idx);
  }, [scrollProgress, introComplete]);

  // 4. Map Active Section Index to Navigation Highlights
  useEffect(() => {
    if (activeSectionIndex === 0) {
      setActiveNavId('hero');
    } else if (activeSectionIndex === 1) {
      setActiveNavId('hero');
    } else if (activeSectionIndex >= 2 && activeSectionIndex <= 8) {
      setActiveNavId('showcase');
    } else if (activeSectionIndex === 9) {
      setActiveNavId('liquid-glass-system');
    } else if (activeSectionIndex === 10) {
      setActiveNavId('portfolio');
    } else if (activeSectionIndex === 11) {
      setActiveNavId('contact');
    }
  }, [activeSectionIndex]);

  // Handler to smoothly scroll to elements via mapped indices
  const scrollToSection = (id: string) => {
    const sectionIndexMap: { [key: string]: number } = {
      'hero': 1,
      'showcase': 2,
      'liquid-glass-system': 9,
      'portfolio': 10,
      'contact': 11
    };

    const targetIndex = sectionIndexMap[id] !== undefined ? sectionIndexMap[id] : 1;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetScroll = (targetIndex / 11) * scrollHeight;

    const isDistant = Math.abs(activeSectionIndex - targetIndex) >= 2;

    if (isDistant && warpRef.current) {
      warpRef.current.trigger(targetScroll, () => {
        setActiveNavId(id);
        setActiveSectionIndex(targetIndex);
      });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
      setActiveNavId(id);
    }
  };

  const handleRequestWarpJump = (targetIndex: number) => {
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetScroll = (targetIndex / 11) * scrollHeight;

    const isDistant = Math.abs(activeSectionIndex - targetIndex) >= 2;

    if (isDistant && warpRef.current) {
      warpRef.current.trigger(targetScroll, () => {
        setActiveSectionIndex(targetIndex);
      });
    } else {
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-[#ece6d9] overflow-x-hidden font-sans">
      
      {/* 1. Opening Split-Text Loader */}
      <AnimatePresence>
        {!introComplete && (
          <OpeningAnimation onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* 2. Three.js Immersive 3D Interactive Canvas */}
      {introComplete && (
        <ThreeCanvas scrollProgress={scrollProgress} />
      )}

      {/* 3. High-End Glassmorphism Navigation Header */}
      {introComplete && (
        <GlassNavbar
          items={navItems}
          activeId={activeNavId}
          onItemSelect={scrollToSection}
          logoText="SUNSHINE"
          rightElement={
            <div className="flex items-center gap-4 text-[10px] font-mono text-[#ece6d9]/50 pointer-events-auto">
              {/* Language Switcher */}
              <div className="flex items-center gap-1 bg-white/[0.02] border border-white/5 rounded-lg p-0.5 select-none">
                {(['EN', 'ES', 'FR', 'JA'] as const).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-1.5 py-0.5 rounded text-[8px] font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                      language === lang
                        ? 'bg-[#c5a059]/25 text-[#c5a059] font-bold border border-[#c5a059]/20'
                        : 'text-[#ece6d9]/40 hover:text-[#ece6d9]/80 border border-transparent'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* Clock */}
              <div className="hidden lg:block border-r border-white/10 pr-4">
                TIME / {currentTime} UTC
              </div>

              {/* Custom Interactive Sound toggle */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSoundActive(!soundActive)} 
                  className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 hover:border-[#c5a059]/40 hover:bg-white/10 rounded-full transition-all cursor-pointer"
                >
                  {soundActive ? (
                    <>
                      <Volume2 className="w-3 h-3 text-[#c5a059] animate-pulse" />
                      <span>AUDIO ON</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3 h-3 text-white/40" />
                      <span>AUDIO OFF</span>
                    </>
                  )}
                </button>
                <AudioVisualizer isActive={soundActive} />
              </div>
            </div>
          }
        />
      )}

      {/* 4. Immersive App Layout (Visible after Loader) */}
      {introComplete && (
        <motion.main
          id="warp-content-wrapper"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative w-full"
        >
          {/* Main Cinematic Scroll Stage */}
          <CinematicJourney 
            onScrollUpdate={(prog) => setScrollProgress(prog)}
            onActiveProjectUpdate={() => {}}
            soundActive={soundActive}
            setSoundActive={setSoundActive}
            currentTime={currentTime}
            onRequestWarpJump={handleRequestWarpJump}
          />

          {/* Luxury System Footer */}
          <footer className="border-t border-white/5 bg-[#050505]/80 backdrop-blur-md py-12 px-4 md:px-12 select-none z-10 relative">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#c5a059] rounded-full flex items-center justify-center text-black font-black text-[10px]">
                  S
                </div>
                <div>
                  <span className="font-extrabold text-xs tracking-wider text-[#ece6d9]">
                    SUNSHINE STUDIO
                  </span>
                  <span className="text-[9px] font-mono block text-[#ece6d9]/30">
                    © 2026 SUNSHINE DIGITAL LTD • SWISS ARCHITECTURE
                  </span>
                </div>
              </div>

              <div className="flex gap-6 text-[10px] font-mono text-[#ece6d9]/40">
                <button onClick={() => scrollToSection('hero')} className="hover:text-[#c5a059] transition-colors bg-transparent border-none cursor-pointer">TOP</button>
                <button onClick={() => scrollToSection('showcase')} className="hover:text-[#c5a059] transition-colors bg-transparent border-none cursor-pointer">SHOWCASE</button>
                <button onClick={() => scrollToSection('liquid-glass-system')} className="hover:text-[#c5a059] transition-colors bg-[#ece6d9]/0 border-none cursor-pointer">GLASS LAB</button>
                <button onClick={() => scrollToSection('portfolio')} className="hover:text-[#c5a059] transition-colors bg-transparent border-none cursor-pointer">PORTFOLIO</button>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#c5a059] transition-colors bg-transparent border-none cursor-pointer">CONTACT</button>
              </div>

              <div className="text-[10px] font-mono text-slate-500 text-right">
                AUTHENTIC CERTIFICATE SYSTEM: ENCRYPTED HTTPS
              </div>

            </div>
          </footer>

        </motion.main>
      )}

      {/* Global Liquid Warp Shutter Transition Portal */}
      {introComplete && <LiquidWarpTransition ref={warpRef} />}

    </div>
  );
}
