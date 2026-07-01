import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Compass, Sparkles, Layout, Cpu, Monitor, Smartphone, 
  MousePointer, ChevronDown, Award, ArrowDown, ArrowRight,
  ShieldCheck, HelpCircle, Mail, Phone, Calendar, Layers, Clock, Zap
} from 'lucide-react';
import { 
  CafeMockup, 
  RealEstateMockup, 
  GymMockup, 
  DentalClinicMockup, 
  DairyMockup, 
  SalonMockup, 
  EcommerceMockup 
} from './MockupPreviews';
import { PortfolioGrid } from './PortfolioGrid';
import { ContactSection } from './ContactSection';
import { PROJECTS_DATA } from './ScrollJourney';
import { GlassPlayground } from './glass-ui/GlassPlayground';
import { useLanguage } from '../lib/LanguageContext';

// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface CinematicJourneyProps {
  onScrollUpdate: (progress: number) => void;
  onActiveProjectUpdate: (index: number) => void;
  soundActive: boolean;
  setSoundActive: (active: boolean) => void;
  currentTime: string;
  onRequestWarpJump?: (targetIndex: number) => void;
}

export const CinematicJourney: React.FC<CinematicJourneyProps> = ({
  onScrollUpdate,
  onActiveProjectUpdate,
  soundActive,
  setSoundActive,
  currentTime,
  onRequestWarpJump
}) => {
  const { language, t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [tilts, setTilts] = useState<{ [key: string]: { x: number; y: number } }>({});

  // 12 Sections
  const sectionIds = [
    'intro', 'hero', 'cafe', 'realestate', 'gym', 'dental', 'dairy', 'salon', 'ecommerce', 'glasslab', 'portfolio', 'contact'
  ];

  // Mouse tilt handlers for mockup frames
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = (x / rect.width) - 0.5;
    const yc = (y / rect.height) - 0.5;

    setTilts(prev => ({
      ...prev,
      [id]: { x: xc * 12, y: yc * -12 }
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTilts(prev => ({
      ...prev,
      [id]: { x: 0, y: 0 }
    }));
  };

  // Setup master GSAP scroll trigger timeline
  useEffect(() => {
    if (!containerRef.current) return;

    const sections = gsap.utils.toArray('.cinematic-section') as HTMLElement[];
    const totalSections = sections.length;

    // Initial setup: Hide all sections except the first one (Intro)
    gsap.set(sections.slice(1), { 
      opacity: 0, 
      scale: 0.82, 
      rotationY: 40, 
      translateZ: -400, 
      pointerEvents: "none",
      visibility: "hidden"
    });

    // Make first section active initially
    gsap.set(sections[0], {
      opacity: 1,
      scale: 1,
      rotationY: 0,
      translateZ: 0,
      pointerEvents: "auto",
      visibility: "visible"
    });

    // Create the master scroll timeline
    const masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
        onUpdate: (self) => {
          const progress = self.progress;
          onScrollUpdate(progress);

          // Calculate current active section index based on scroll position
          const rawIndex = progress * (totalSections - 1);
          const idx = Math.max(0, Math.min(totalSections - 1, Math.round(rawIndex)));
          
          if (idx !== activeIndex) {
            setActiveIndex(idx);
            // If it corresponds to a project (indices 2 to 8)
            if (idx >= 2 && idx <= 8) {
              onActiveProjectUpdate(idx - 2);
            } else {
              onActiveProjectUpdate(0); // fallback
            }
          }
        }
      }
    });

    // Build transition animations for every adjacent pair of sections
    sections.forEach((section, index) => {
      if (index === 0) return;

      const prevSection = sections[index - 1];
      const positionLabel = `section-${index}`;

      // Transition OUT previous section
      masterTimeline.to(prevSection, {
        opacity: 0,
        scale: 1.18,
        rotationY: -40,
        translateZ: 400,
        pointerEvents: "none",
        visibility: "hidden",
        duration: 1,
        ease: "power2.inOut"
      }, positionLabel)
      
      // Transition IN current section
      .to(section, {
        opacity: 1,
        scale: 1,
        rotationY: 0,
        translateZ: 0,
        pointerEvents: "auto",
        visibility: "visible",
        duration: 1,
        ease: "power2.inOut"
      }, positionLabel);

      // Deep parallax nested layers inside the entering section
      const bgElements = (section as HTMLElement).querySelectorAll('.js-parallax-bg');
      const textElements = (section as HTMLElement).querySelectorAll('.js-parallax-text');
      const mediaElements = (section as HTMLElement).querySelectorAll('.js-parallax-media');

      if (bgElements.length) {
        masterTimeline.fromTo(bgElements,
          { opacity: 0, scale: 0.8 },
          { opacity: 0.35, scale: 1, duration: 1, ease: "power2.out" },
          positionLabel + "+=0.1"
        );
      }

      if (textElements.length) {
        masterTimeline.fromTo(textElements,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out" },
          positionLabel + "+=0.2"
        );
      }

      if (mediaElements.length) {
        masterTimeline.fromTo(mediaElements,
          { scale: 0.85, rotateX: 10, rotateY: 15, z: -150, opacity: 0 },
          { scale: 1, rotateX: 0, rotateY: 0, z: 0, opacity: 1, duration: 0.9, ease: "back.out(1.1)" },
          positionLabel + "+=0.15"
        );
      }
    });

    // Clean up all ScrollTriggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Quick navigation scroll trigger proxy
  const jumpToSection = (index: number) => {
    if (onRequestWarpJump) {
      onRequestWarpJump(index);
    } else {
      if (!containerRef.current) return;
      const totalHeight = containerRef.current.scrollHeight - window.innerHeight;
      const targetScroll = (index / (sectionIds.length - 1)) * totalHeight;
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  const getThemeGradient = (id: string) => {
    switch (id) {
      case 'cafe': return 'from-amber-600/25 to-yellow-600/5';
      case 'realestate': return 'from-blue-600/25 to-indigo-600/5';
      case 'gym': return 'from-lime-600/25 to-emerald-600/5';
      case 'dental': return 'from-emerald-600/25 to-teal-600/5';
      case 'dairy': return 'from-sky-600/25 to-blue-600/5';
      case 'salon': return 'from-rose-600/25 to-pink-600/5';
      case 'ecommerce': return 'from-yellow-600/25 to-amber-600/5';
      default: return 'from-[#c5a059]/20 to-transparent';
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full z-10"
      style={{ height: `${sectionIds.length * 100}vh` }} // 1100vh total scrolling track
    >
      {/* Immersive Viewport Stage */}
      <div 
        ref={viewportRef}
        className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center bg-transparent"
        style={{ perspective: "1500px", transformStyle: "preserve-3d" }}
      >
        
        {/* Dynamic Section Indicator Left Rail */}
        <div className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3.5 select-none">
          {sectionIds.map((id, index) => (
            <button
              key={id}
              onClick={() => jumpToSection(index)}
              className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            >
              <div className="relative flex items-center justify-center">
                <span className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index 
                    ? 'bg-[#c5a059] scale-150 shadow-[0_0_8px_#c5a059]' 
                    : 'bg-white/15 group-hover:bg-white/40 group-hover:scale-125'
                }`} />
                {activeIndex === index && (
                  <span className="absolute w-4 h-4 rounded-full border border-[#c5a059]/30 animate-ping pointer-events-none" />
                )}
              </div>
              <span className={`text-[9px] font-mono tracking-widest uppercase transition-all duration-300 opacity-0 group-hover:opacity-100 ${
                activeIndex === index ? 'text-[#c5a059] opacity-100 font-bold' : 'text-[#ece6d9]/40'
              }`}>
                {id === 'cafe' ? "Maison d'Orum" : 
                 id === 'realestate' ? 'Nexus' : 
                 id === 'gym' ? 'Vigor' : 
                 id === 'dental' ? 'Aura Dental' : 
                 id === 'dairy' ? 'Pure Crème' : 
                 id === 'salon' ? 'Maison Glow' : 
                 id === 'ecommerce' ? 'Volt Droppers' : id}
              </span>
            </button>
          ))}
        </div>

        {/* Master Top Progress indicator */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-white/5 z-40">
          <div 
            className="h-full bg-gradient-to-r from-[#c5a059] via-[#c5a059] to-[#c5a059] transition-all duration-100 shadow-[0_0_10px_#c5a059]"
            style={{ width: `${(activeIndex / (sectionIds.length - 1)) * 100}%` }}
          />
        </div>

        {/* ======================================= */}
        {/* SECTION 1: CINEMATIC INTRO SPLASH      */}
        {/* ======================================= */}
        <section className="cinematic-section absolute inset-0 w-full h-full flex flex-col justify-between p-6 md:p-12 z-20">
          <div />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-xs font-mono text-[#c5a059] uppercase tracking-widest js-parallax-text">
              <Award className="w-3.5 h-3.5 animate-pulse" /> {t('intro_subtitle')}
            </div>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight uppercase leading-none js-parallax-text font-sans text-cream">
              {t('intro_title_1')} <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a059] to-white">{t('intro_title_2')}</span>
            </h1>
            <p className="text-xs md:text-sm text-[#ece6d9]/60 max-w-xl mx-auto leading-relaxed js-parallax-text">
              {t('intro_desc_1')}
            </p>
            <div className="pt-6 flex justify-center js-parallax-text">
              <button 
                onClick={() => jumpToSection(1)}
                className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[#ece6d9] text-[10px] font-mono tracking-widest uppercase hover:bg-white/10 hover:border-[#c5a059]/50 transition-all cursor-pointer flex items-center gap-2"
              >
                {t('loader_ready')} <ArrowRight className="w-3.5 h-3.5 text-[#c5a059]" />
              </button>
            </div>
          </div>
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-[#ece6d9]/40 border-t border-white/5 pt-4">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[#c5a059] animate-spin-slow" />
              <span>EST. 2026 / CHRONICLES PROLOGUE</span>
            </div>
            <div className="flex items-center gap-1.5 animate-bounce">
              <span>{t('intro_scroll').toUpperCase()}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#c5a059]" />
            </div>
            <span>VOLUME I / CHAPTER I</span>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 2: LUXURY HERO SECTION          */}
        {/* ======================================= */}
        <section className="cinematic-section absolute inset-0 w-full h-full flex flex-col justify-between p-6 md:p-12 z-20">
          <div />
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-xs font-mono text-[#c5a059] uppercase tracking-widest js-parallax-text">
              <Sparkles className="w-3.5 h-3.5" /> {t('hero_subtitle')}
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tight text-[#ece6d9] leading-tight uppercase font-sans js-parallax-text">
              {t('hero_title')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#f0ebe1] to-[#c5a059]">
                STUDIO
              </span>
            </h1>
            <p className="text-xs md:text-base text-[#ece6d9]/70 max-w-2xl mx-auto leading-relaxed font-sans js-parallax-text">
              {t('hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 js-parallax-text">
              <button
                onClick={() => jumpToSection(2)}
                className="px-8 py-3.5 rounded-full bg-[#c5a059] text-black text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#b08c48] hover:scale-102 active:scale-98 cursor-pointer transition-all flex items-center gap-2 shadow-lg shadow-[#c5a059]/20"
              >
                {t('portfolio_view')} {t('nav_showcase')} <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => jumpToSection(10)}
                className="px-8 py-3.5 rounded-full bg-white/5 border border-white/10 text-white hover:border-[#c5a059]/40 hover:bg-white/10 text-xs font-mono font-bold uppercase tracking-wider hover:scale-102 active:scale-98 cursor-pointer transition-all flex items-center gap-2 backdrop-blur-md"
              >
                {t('contact_subtitle')} <ArrowRight className="w-3.5 h-3.5 text-[#c5a059]" />
              </button>
            </div>
          </div>
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-[#ece6d9]/40 border-t border-white/5 pt-4">
            <div>{t('intro_coordinates')}</div>
            <div className="flex items-center gap-1 text-[#c5a059] uppercase animate-pulse">
              {t('hero_scroll')} <ChevronDown className="w-3 h-3 text-[#c5a059]" />
            </div>
            <div>{t('intro_fps')}</div>
          </div>
        </section>

        {/* ======================================= */}
        {/* ======================================= */}
        {/* SECTIONS 3 - 9: INTERACTIVE MOCKUPS    */}
        {/* ======================================= */}
        {PROJECTS_DATA.map((project, index) => {
          const mockupTilt = tilts[project.id] || { x: 0, y: 0 };
          const localizedCategory = t(`project_${project.id}_category`) || project.category;
          const localizedTagline = t(`project_${project.id}_tagline`) || project.tagline;
          const localizedDescription = t(`project_${project.id}_desc`) || project.description;
          const localizedFeatures = [
            t(`project_${project.id}_feat_1`) || project.features[0],
            t(`project_${project.id}_feat_2`) || project.features[1],
            t(`project_${project.id}_feat_3`) || project.features[2],
          ];

          return (
            <section 
              key={project.id} 
              className="cinematic-section absolute inset-0 w-full h-full flex flex-col justify-between p-6 md:p-12 z-20"
            >
              {/* Header coordinate info */}
              <div className="flex items-center justify-between z-20 mt-2">
                <div className="flex items-center gap-2">
                  <Layout className="w-4 h-4 text-[#c5a059] animate-pulse" />
                  <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-[#ece6d9]/60">
                    {t('showcase_title')} / 0{index + 1}
                  </span>
                </div>
                <div className="text-[10px] md:text-xs font-mono text-[#c5a059]/80 bg-[#c5a059]/5 border border-[#c5a059]/10 rounded-full px-3 py-1 flex items-center gap-1.5 backdrop-blur-md">
                  <Cpu className="w-3 h-3 text-[#c5a059] animate-spin-slow" />
                  {t('showcase_protocol')}
                </div>
              </div>

              {/* Main Grid content */}
              <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-4">
                
                {/* Left Panel: Luxury Typography Content */}
                <div className="col-span-1 lg:col-span-5 flex flex-col justify-center text-left text-cream z-20 max-w-xl js-parallax-text space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]">
                      {project.year}
                    </span>
                    <span className="text-xs tracking-wider uppercase text-white/50 font-medium">
                      {localizedCategory}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#ece6d9] leading-tight uppercase font-sans">
                    {project.name}
                  </h2>

                  <p className="text-sm italic text-[#c5a059] font-serif">
                    "{localizedTagline}"
                  </p>

                  <p className="text-xs md:text-sm text-[#ece6d9]/70 leading-relaxed font-sans">
                    {localizedDescription}
                  </p>

                  <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-4 text-[11px] md:text-xs">
                    <div>
                      <h4 className="text-[#c5a059] font-mono uppercase tracking-wider mb-1">{t('portfolio_scope')}</h4>
                      <ul className="space-y-1 text-white/60">
                        {project.services.map((svc) => (
                          <li key={svc} className="flex items-center gap-1.5">
                            <Compass className="w-3 h-3 text-[#c5a059]/40 shrink-0" />
                            {svc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-[#c5a059] font-mono uppercase tracking-wider mb-1">{t('portfolio_highlights')}</h4>
                      <ul className="space-y-1 text-[#ece6d9]/80 font-medium">
                        {localizedFeatures.map((feat) => (
                          <li key={feat} className="flex items-center gap-1.5">
                            <Sparkles className="w-3 h-3 text-[#c5a059] shrink-0" />
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2 text-[10px] text-[#ece6d9]/40 font-mono uppercase">
                    <MousePointer className="w-3.5 h-3.5 text-[#c5a059] animate-bounce" />
                    {t('showcase_interact')}
                  </div>
                </div>

                {/* Right Panel: Device Mockup */}
                <div className="col-span-1 lg:col-span-7 flex items-center justify-center relative z-20">
                  <div className={`absolute w-[120%] h-[120%] bg-gradient-to-tr ${getThemeGradient(project.id)} blur-3xl rounded-full opacity-35 transition-all duration-700 pointer-events-none js-parallax-bg`} />

                  <div
                    onMouseMove={(e) => handleMouseMove(e, project.id)}
                    onMouseLeave={() => handleMouseLeave(project.id)}
                    style={{
                      transform: `perspective(1000px) rotateY(${mockupTilt.x}deg) rotateX(${mockupTilt.y}deg)`,
                      transition: 'transform 0.15s ease-out',
                    }}
                    className="w-full max-w-xl aspect-[16/10.5] rounded-2xl bg-black/45 border border-white/10 backdrop-blur-md shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col js-parallax-media"
                  >
                    {/* Device Address Bar */}
                    <div className="h-9 px-4 flex items-center gap-2 bg-white/5 border-b border-white/5 flex-shrink-0 select-none">
                      <div className="flex gap-1.5 mr-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/60 border border-red-500/25" />
                        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60 border border-yellow-500/25" />
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500/60 border border-green-500/25" />
                      </div>
                      
                      <div className="flex-1 max-w-md h-5.5 rounded bg-black/35 border border-white/5 flex items-center justify-center text-[10px] text-[#ece6d9]/40 font-mono tracking-wider">
                        https://sunshine.studio/labs/{project.id}
                      </div>

                      <div className="flex gap-2">
                        <Monitor className="w-3.5 h-3.5 text-white/40" />
                        <Smartphone className="w-3.5 h-3.5 text-white/20" />
                      </div>
                    </div>

                    {/* Interactive Frame */}
                    <div className="flex-1 w-full bg-black relative">
                      {project.mockupType === 'cafe' && <CafeMockup isActive={activeIndex === index + 2} />}
                      {project.mockupType === 'realestate' && <RealEstateMockup isActive={activeIndex === index + 2} />}
                      {project.mockupType === 'gym' && <GymMockup isActive={activeIndex === index + 2} />}
                      {project.mockupType === 'dental' && <DentalClinicMockup isActive={activeIndex === index + 2} />}
                      {project.mockupType === 'dairy' && <DairyMockup isActive={activeIndex === index + 2} />}
                      {project.mockupType === 'salon' && <SalonMockup isActive={activeIndex === index + 2} />}
                      {project.mockupType === 'ecommerce' && <EcommerceMockup isActive={activeIndex === index + 2} />}
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom indicators */}
              <div className="flex items-center justify-between z-20 mb-2">
                <div className="flex items-center gap-1 text-[10px] font-mono text-[#ece6d9]/40">
                  <span>{t('footer_engine')} V1.0</span>
                  <span>•</span>
                  <span className="text-[#c5a059]">{t('showcase_rendering')}</span>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-mono text-[#c5a059] uppercase animate-pulse">
                  {t('showcase_scroll')} <ChevronDown className="w-3.5 h-3.5 text-[#c5a059]" />
                </div>

                <div className="flex gap-1.5 text-[10px] font-mono text-[#ece6d9]/40">
                  <span>{index + 1}</span>
                  <span>/</span>
                  <span>{PROJECTS_DATA.length}</span>
                </div>
              </div>
            </section>
          );
        })}

        {/* ======================================= */}
        {/* SECTION 10: LIQUID GLASS LAB SHAPEWAY   */}
        {/* ======================================= */}
        <section className="cinematic-section absolute inset-0 w-full h-full flex flex-col justify-between overflow-y-auto p-6 md:p-12 z-20">
          <div className="w-full mt-12 mb-auto js-parallax-media">
            <GlassPlayground />
          </div>
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-[#ece6d9]/40 border-t border-white/5 pt-4 mt-8 flex-shrink-0">
            <div>{t('glass_lab_title')}</div>
            <div className="flex items-center gap-1 text-[#c5a059] uppercase animate-pulse">
              {t('glass_lab_scroll')} <ChevronDown className="w-3.5 h-3.5 text-[#c5a059]" />
            </div>
            <div>010 / 012</div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 11: PORTFOLIO GRID DECK         */}
        {/* ======================================= */}
        <section className="cinematic-section absolute inset-0 w-full h-full flex flex-col justify-between overflow-y-auto p-6 md:p-12 z-20">
          <div className="w-full mt-12 mb-auto js-parallax-media">
            <PortfolioGrid />
          </div>
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-[#ece6d9]/40 border-t border-white/5 pt-4 mt-8 flex-shrink-0">
            <div>{t('nav_portfolio').toUpperCase()}</div>
            <div className="flex items-center gap-1 text-[#c5a059] uppercase animate-pulse">
              {t('portfolio_scroll')} <ChevronDown className="w-3.5 h-3.5 text-[#c5a059]" />
            </div>
            <div>011 / 012</div>
          </div>
        </section>

        {/* ======================================= */}
        {/* SECTION 12: CONTACT CONCEPTION CARD     */}
        {/* ======================================= */}
        <section className="cinematic-section absolute inset-0 w-full h-full flex flex-col justify-between overflow-y-auto p-6 md:p-12 z-20">
          <div className="w-full mt-12 mb-auto js-parallax-media">
            <ContactSection />
          </div>
          <div className="w-full flex justify-between items-center text-[10px] font-mono text-[#ece6d9]/40 border-t border-white/5 pt-4 mt-8 flex-shrink-0">
            <div>{t('contact_subtitle')}</div>
            <div className="flex items-center gap-1 text-[#c5a059] uppercase">
              {t('contact_end')}
            </div>
            <div>012 / 012</div>
          </div>
        </section>

      </div>
    </div>
  );
};
export default CinematicJourney;
