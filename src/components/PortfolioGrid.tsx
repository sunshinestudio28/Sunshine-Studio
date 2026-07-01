import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { gsap } from 'gsap';
import { 
  X, ExternalLink, Calendar, Users, Award, 
  Settings, ArrowRight, ShieldCheck, Sparkles, Check, ChevronRight 
} from 'lucide-react';
import { PROJECTS_DATA } from './ScrollJourney';
import { 
  CafeMockup, 
  RealEstateMockup, 
  GymMockup, 
  DentalClinicMockup, 
  DairyMockup, 
  SalonMockup, 
  EcommerceMockup 
} from './MockupPreviews';
import { Project } from '../types';
import { useLanguage } from '../lib/LanguageContext';

// Gorgeous animated vector preview representing each system schematic
const ProjectImagePreview: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'cafe':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-[#c5a059]" fill="none" stroke="currentColor">
          <circle cx="50" cy="50" r="35" strokeDasharray="3 3" className="opacity-30 animate-[spin_40s_linear_infinite]" />
          <path d="M50 25 Q58 32 50 38 T50 48" strokeWidth="1.5" className="animate-pulse" />
          <path d="M35 52 H65 L60 74 H40 Z" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
          <path d="M60 55 A5 5 0 0 1 65 60 A5 5 0 0 1 60 65" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" className="opacity-15" />
        </svg>
      );
    case 'realestate':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-blue-400" fill="none" stroke="currentColor">
          <path d="M10 50 L90 50 M50 10 L50 90" strokeWidth="0.5" strokeDasharray="1 3" className="opacity-25" />
          <path d="M25 78 L35 42 L65 32 L75 78 Z" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08" />
          <path d="M35 42 L50 62 L65 32" strokeWidth="1.5" strokeDasharray="2 2" />
          <circle cx="50" cy="62" r="3" fill="currentColor" className="animate-ping" />
          <circle cx="50" cy="62" r="1.5" fill="currentColor" />
          <path d="M15 78 H85" strokeWidth="2" className="opacity-40" />
        </svg>
      );
    case 'gym':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-lime-400" fill="none" stroke="currentColor">
          <path d="M10 50 H28 L35 20 L44 80 L52 35 L58 58 L65 50 H90" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
          <circle cx="44" cy="80" r="3" fill="currentColor" />
          <circle cx="35" cy="20" r="3" fill="currentColor" />
          <rect x="20" y="82" width="60" height="3" rx="1.5" fill="currentColor" fillOpacity="0.15" stroke="none" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-cyan-400" fill="none" stroke="currentColor">
          <circle cx="50" cy="50" r="32" strokeWidth="0.75" className="opacity-20" />
          <circle cx="50" cy="50" r="22" strokeWidth="1" strokeDasharray="4 2" className="animate-[spin_25s_linear_infinite]" />
          <path d="M50 32 C41 32 37 42 37 54 C37 66 43 72 50 78 C57 72 63 66 63 54 C63 42 59 32 50 32 Z" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
          <line x1="50" y1="15" x2="50" y2="85" strokeWidth="0.5" strokeDasharray="2 4" className="opacity-30" />
        </svg>
      );
    case 'dairy':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-amber-100" fill="none" stroke="currentColor">
          <path d="M42 28 H58 L55 40 H45 Z" strokeWidth="1.5" />
          <path d="M37 43 C37 40 63 40 63 43 L66 82 H34 Z" strokeWidth="2" fill="currentColor" fillOpacity="0.1" />
          <circle cx="50" cy="62" r="5" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="50" cy="22" r="2" fill="currentColor" className="animate-bounce" />
        </svg>
      );
    case 'salon':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-amber-300" fill="none" stroke="currentColor">
          <g transform="rotate(-20 50 50)" className="origin-center">
            <circle cx="43" cy="68" r="7" strokeWidth="1.5" />
            <circle cx="57" cy="68" r="7" strokeWidth="1.5" />
            <line x1="43" y1="61" x2="48" y2="28" strokeWidth="2" />
            <line x1="57" y1="61" x2="52" y2="28" strokeWidth="2" />
          </g>
          <path d="M22 22 L27 30 L18 28 Z" fill="currentColor" className="animate-pulse" />
          <path d="M78 22 L73 30 L82 28 Z" fill="currentColor" className="animate-pulse opacity-60" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg viewBox="0 0 100 100" className="w-24 h-24 text-purple-400" fill="none" stroke="currentColor">
          <rect x="32" y="38" width="36" height="40" rx="5" strokeWidth="2" fill="currentColor" fillOpacity="0.08" />
          <path d="M41 38 C41 22 59 22 59 38" strokeWidth="1.5" />
          <circle cx="50" cy="58" r="3.5" fill="currentColor" className="animate-ping" />
          <circle cx="50" cy="58" r="2" fill="currentColor" />
          <path d="M22 42 L12 48" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M78 42 L88 48" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
};

export const PortfolioGrid: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [tilts, setTilts] = useState<{ [key: string]: { x: number; y: number } }>({});

  const modalOverlayRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  // GSAP Animation for opening the fullscreen modal
  useEffect(() => {
    if (selectedProject) {
      const overlay = modalOverlayRef.current;
      const content = modalContentRef.current;
      if (!overlay || !content) return;

      gsap.killTweensOf([overlay, content]);

      // Set initial state
      gsap.set(overlay, { opacity: 0 });
      gsap.set(content, { 
        scale: 0.82, 
        opacity: 0, 
        y: 60,
        rotateX: 12,
        transformOrigin: "center center"
      });

      // Animate Entrance
      const tl = gsap.timeline();
      tl.to(overlay, {
        opacity: 1,
        duration: 0.45,
        ease: "power2.out"
      });
      tl.to(content, {
        scale: 1,
        opacity: 1,
        y: 0,
        rotateX: 0,
        duration: 0.65,
        ease: "power3.out"
      }, "-=0.25");
    }
  }, [selectedProject]);

  // GSAP Animation for closing the fullscreen modal
  const handleClose = () => {
    const overlay = modalOverlayRef.current;
    const content = modalContentRef.current;
    if (!overlay || !content) {
      setSelectedProject(null);
      return;
    }

    gsap.killTweensOf([overlay, content]);

    const tl = gsap.timeline({
      onComplete: () => {
        setSelectedProject(null);
      }
    });

    tl.to(content, {
      scale: 0.85,
      opacity: 0,
      y: 40,
      rotateX: -8,
      duration: 0.4,
      ease: "power2.in"
    });
    tl.to(overlay, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in"
    }, "-=0.25");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = (x / rect.width) - 0.5;
    const yc = (y / rect.height) - 0.5;

    setTilts(prev => ({
      ...prev,
      [id]: { x: xc * 16, y: yc * -16 } // pronounced, luxury 3D tilt
    }));
  };

  const handleMouseLeave = (id: string) => {
    setTilts(prev => ({
      ...prev,
      [id]: { x: 0, y: 0 }
    }));
  };

  const renderFullscreenMockup = (type: string) => {
    const active = true;
    switch (type) {
      case 'cafe': return <CafeMockup isActive={active} />;
      case 'realestate': return <RealEstateMockup isActive={active} />;
      case 'gym': return <GymMockup isActive={active} />;
      case 'dental': return <DentalClinicMockup isActive={active} />;
      case 'dairy': return <DairyMockup isActive={active} />;
      case 'salon': return <SalonMockup isActive={active} />;
      case 'ecommerce': return <EcommerceMockup isActive={active} />;
      default: return null;
    }
  };

  return (
    <div id="portfolio" className="relative w-full py-24 px-4 md:px-12 bg-transparent z-10 select-none">
      {/* Decorative Golden Ambient Lighting */}
      <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] bg-[#c5a059]/5 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-[#c5a059]/3 blur-[100px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-4xl mx-auto text-center mb-20 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-xs font-mono text-[#c5a059]">
          <Award className="w-3.5 h-3.5" /> {t('portfolio_title')}
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-[#ece6d9] tracking-tight uppercase">
          {t('portfolio_subtitle')}
        </h2>
        <p className="text-sm md:text-base text-[#ece6d9]/60 max-w-xl mx-auto leading-relaxed">
          {t('portfolio_desc')}
        </p>
      </div>

      {/* Floating 3D Portfolio Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1200px]">
        {PROJECTS_DATA.map((project, index) => {
          const cardTilt = tilts[project.id] || { x: 0, y: 0 };
          const localizedCategory = t(`project_${project.id}_category`) || project.category;
          const localizedDescription = t(`project_${project.id}_desc`) || project.description;
          return (
            <motion.div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onMouseMove={(e) => handleMouseMove(e, project.id)}
              onMouseLeave={() => handleMouseLeave(project.id)}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 5 + (index % 3) * 0.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.18,
              }}
              style={{
                transform: `rotateY(${cardTilt.x}deg) rotateX(${cardTilt.y}deg)`,
                transition: 'transform 0.1s ease-out',
                transformStyle: 'preserve-3d',
              }}
              className="group relative rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#c5a059]/40 backdrop-blur-xl p-6 flex flex-col justify-between h-[420px] shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_60px_rgba(197,160,89,0.12)] cursor-pointer overflow-hidden transition-colors duration-300"
            >
              {/* Background gradient reflection/sheen on hover */}
              <div 
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#c5a059]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" 
                style={{ transform: 'translateZ(-10px)' }}
              />

              {/* 1. IMAGE PREVIEW PANEL (Glowing schematic glass tray) */}
              <div 
                className="relative w-full h-[150px] rounded-xl bg-black/40 border border-white/5 flex items-center justify-center overflow-hidden group-hover:border-[#c5a059]/20 transition-all duration-300"
                style={{ 
                  transform: 'translateZ(30px)',
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* Visual Glow Ambient Backlight */}
                <div className={`absolute w-12 h-12 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500 bg-[#c5a059]`} />
                
                {/* Render Custom Vector Artwork representational UI */}
                <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
                  <ProjectImagePreview id={project.id} />
                </div>
                
                {/* Tech specifications grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none opacity-40" />
                
                {/* Hover indicator overlay */}
                <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[8px] font-mono tracking-widest text-[#c5a059] uppercase bg-[#c5a059]/10 px-1.5 py-0.5 rounded border border-[#c5a059]/20 animate-pulse">
                    {t('portfolio_ready')}
                  </span>
                </div>
              </div>

              {/* 2. SPECIFICATION OVERVIEW CARD DATA */}
              <div 
                className="mt-5 space-y-2 flex-1 flex flex-col justify-center"
                style={{ transform: 'translateZ(15px)' }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-[#c5a059] font-bold bg-[#c5a059]/5 px-2 py-0.5 rounded border border-[#c5a059]/15">
                    {localizedCategory}
                  </span>
                  <span className="text-[9px] font-mono text-[#ece6d9]/30">
                    S/N: 026-{index + 1}
                  </span>
                </div>
                
                <h3 className="text-xl font-black text-[#ece6d9] tracking-tight group-hover:text-[#c5a059] transition-colors uppercase mt-1">
                  {project.name}
                </h3>
                
                <p className="text-xs text-[#ece6d9]/50 line-clamp-2 leading-relaxed font-sans">
                  {localizedDescription}
                </p>
              </div>

              {/* 3. VIEW LIVE SYSTEM TRIGGER BUTTON */}
              <div 
                className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto"
                style={{ transform: 'translateZ(25px)' }}
              >
                <span className="text-[9px] font-mono text-[#ece6d9]/30 uppercase">
                  {t('portfolio_launch')} {project.year} PROTO
                </span>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // prevent card double click
                    setSelectedProject(project);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#c5a059]/10 hover:bg-[#c5a059] text-[#c5a059] hover:text-black border border-[#c5a059]/30 hover:border-[#c5a059] rounded-full text-xs font-mono font-bold transition-all duration-300 cursor-pointer active:scale-95 group/btn"
                >
                  {t('portfolio_view')}
                  <ChevronRight className="w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Immersive Fullscreen Project View Modal overlay (GSAP-powered) */}
      <AnimatePresence>
        {selectedProject && (
          <div
            ref={modalOverlayRef}
            className="fixed inset-0 bg-black/90 z-[9999] backdrop-blur-2xl overflow-y-auto px-4 py-8 md:p-12 flex items-center justify-center font-sans perspective-[1500px]"
          >
            <div
              ref={modalContentRef}
              className="relative w-full max-w-5xl bg-[#050505] border border-white/10 rounded-3xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.9)] flex flex-col lg:flex-row h-auto lg:h-[80vh] pointer-events-auto"
            >
              
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/40 border border-white/15 text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Side: Interactive Mockup Live Sandbox */}
              <div className="w-full lg:w-1/2 bg-black h-80 lg:h-full relative border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
                <div className="h-10 px-4 bg-white/5 border-b border-white/15 flex items-center justify-between select-none shrink-0">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <span className="text-[10px] text-white/40 font-mono tracking-wider">
                    https://sunshine.studio/view/{selectedProject.id}
                  </span>
                  <Settings className="w-3.5 h-3.5 text-white/20" />
                </div>
                
                {/* Embedded Active Mini App */}
                <div className="flex-1 w-full bg-black relative overflow-hidden">
                  {renderFullscreenMockup(selectedProject.mockupType)}
                </div>
              </div>

              {/* Right Side: Case Study Metadata & Stats */}
              <div className="w-full lg:w-1/2 p-6 md:p-10 flex flex-col justify-between overflow-y-auto h-auto lg:h-full text-cream space-y-6">
                
                {/* Intro Section */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059]">
                      CASE STUDY / {selectedProject.year}
                    </span>
                    <span className="text-xs text-white/40 tracking-wider">
                      {t(`project_${selectedProject.id}_category`) || selectedProject.category}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight">
                    {selectedProject.name}
                  </h3>
                  <p className="text-xs italic text-[#c5a059] font-serif">
                    "{t(`project_${selectedProject.id}_tagline`) || selectedProject.tagline}"
                  </p>
                  <p className="text-xs text-white/70 leading-relaxed">
                    {t(`project_${selectedProject.id}_desc`) || selectedProject.description}
                  </p>
                </div>

                {/* Scope of Work */}
                <div className="space-y-2 pt-4 border-t border-white/5">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#c5a059]">
                    {t('portfolio_scope')}
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs text-white/60">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#c5a059]/50" />
                      Client: {selectedProject.client}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#c5a059]/50" />
                      Launched: Fall {selectedProject.year}
                    </div>
                  </div>
                </div>

                {/* Key Features Checkbox List */}
                <div className="space-y-2 pt-4 border-t border-white/5">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#c5a059]">
                    {t('portfolio_highlights')}
                  </h4>
                  <ul className="space-y-2 text-xs text-white/80">
                    {[
                      t(`project_${selectedProject.id}_feat_1`) || selectedProject.features[0],
                      t(`project_${selectedProject.id}_feat_2`) || selectedProject.features[1],
                      t(`project_${selectedProject.id}_feat_3`) || selectedProject.features[2],
                    ].map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <span className="p-0.5 bg-[#c5a059]/10 border border-[#c5a059]/30 rounded">
                          <Check className="w-3 h-3 text-[#c5a059]" />
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dynamic Agency Guarantee */}
                <div className="bg-[#c5a059]/5 border border-[#c5a059]/10 rounded-xl p-3 flex items-start gap-2.5 text-[11px] text-[#c5a059]/80 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block mb-0.5">{t('portfolio_craft')}</span>
                    {t('portfolio_guarantee')}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortfolioGrid;
