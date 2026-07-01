import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Sparkles, Monitor, Cpu, Compass, Layout, 
  Smartphone, MousePointer, Shield, ChevronDown 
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
import { Project } from '../types';

interface ScrollJourneyProps {
  onScrollUpdate: (progress: number) => void;
  onActiveProjectUpdate: (index: number) => void;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 'cafe',
    name: "Maison d'Orum",
    category: "Gastronomy & Cafe",
    year: "2026",
    tagline: "Thermodynamic Coffee Extraction",
    description: "An artisan, golden-accented digital menu showcasing luxury micro-lot brewing. Integrates custom warm amber lighting, responsive brewing tabs, and real-time ordering simulation.",
    mockupType: 'cafe',
    themeColor: 'from-amber-600/30 to-yellow-600/10',
    client: "Orum Coffee Roasters",
    services: ["Front-end Development", "3D WebGL Fluid Animation", "UX/UI Design"],
    features: ["Golden-Aura Backlight", "Dynamic Menu Categorizer", "One-Click Order Simulation"]
  },
  {
    id: 'realestate',
    name: "Nexus Residences",
    category: "Luxury Property",
    year: "2026",
    tagline: "Sovereign Architectural Glasshouses",
    description: "An elite architectural portfolio for modern clifftop properties. Includes dynamic villa selection, real-time specifications grids, and simulated private flight tour scheduling.",
    mockupType: 'realestate',
    themeColor: 'from-blue-600/30 to-indigo-600/10',
    client: "Nexus Architectural Group",
    services: ["Creative Web Direction", "Interactive Property Carousels", "Lead Capture Engine"],
    features: ["Cinematic Hero Mockups", "Responsive Specs Grid", "Private Jet Tour Scheduler"]
  },
  {
    id: 'gym',
    name: "Vigor Biometric Labs",
    category: "Bio-Tech & Fitness",
    year: "2026",
    tagline: "Synchronized Human Optimization",
    description: "A dark cyberpunk fitness hub. Features a real-time calorie burn accumulator, biometric tracking simulation, and custom workout protocol triggers with vivid lime-neon indicators.",
    mockupType: 'gym',
    themeColor: 'from-lime-600/30 to-emerald-600/10',
    client: "Vigor Group LLC",
    services: ["Biometric Dashboard UI", "Custom State Management", "Performance Optimization"],
    features: ["Live KCal Accumulator", "Interactive Workout Preprocessor", "High-Contrast Cyberpunk UI"]
  },
  {
    id: 'dental',
    name: "Aura Laser Dentistry",
    category: "Premium Healthcare",
    year: "2026",
    tagline: "Laser-Precise Orthodontic Wellness",
    description: "An ultra-clean, spa-like medical portal. Focuses on patient comfort, offering direct laser treatment selectors, dentist team previews, and a 1-click consultation scheduler with instant confirmation.",
    mockupType: 'dental',
    themeColor: 'from-emerald-600/30 to-teal-600/10',
    client: "Aura Medical Partners",
    services: ["Appointment UX Strategy", "Patient Conversion Funnel", "Visual Identity System"],
    features: ["Clinical Service Panel", "Active Confirmation Engine", "High-Contrast Light Theme"]
  },
  {
    id: 'dairy',
    name: "Pure Crème",
    category: "Organic Farm Heritage",
    year: "2026",
    tagline: "A2 Jersey Heirloom Pastures",
    description: "An organic farm-to-table experience. Features an interactive milk density and creaminess slider that visually scales the fat levels of the product on a dynamic bottle mesh.",
    mockupType: 'dairy',
    themeColor: 'from-sky-600/30 to-blue-600/10',
    client: "Crème De Lait Cooperative",
    services: ["Procedural Animation Canvas", "Dynamic Form Controls", "Branding Design"],
    features: ["Fluid Fat Density Slider", "Organic Micro-Checks", "Clean Minimal Cream Aesthetics"]
  },
  {
    id: 'salon',
    name: "Maison Glow",
    category: "Couture Beauty & Spa",
    year: "2026",
    tagline: "Haute Couture Aesthetic Spa",
    description: "A rose-gold, boutique beauty experience. Includes specialized premium care selectors, rate scores, and a custom appointment summary system with live pricing feedback.",
    mockupType: 'salon',
    themeColor: 'from-rose-600/30 to-pink-600/10',
    client: "Maison Glow Cosmetics",
    services: ["High-End E-Commerce Strategy", "Interactive Booking Layout", "Brand Architecture"],
    features: ["Bespoke Care Selector", "Live Pricing Feedback Engine", "Rose-Gold Accent Themes"]
  },
  {
    id: 'ecommerce',
    name: "Volt Acoustic Droppers",
    category: "High-End Sound",
    year: "2026",
    tagline: "Audiophile Gilded Droppers",
    description: "An upscale minimal hardware e-commerce store. Showcase premium speakers, featuring dynamic color swatches, active pulsing acoustic rings, and an interactive shopping cart badge.",
    mockupType: 'ecommerce',
    themeColor: 'from-yellow-600/30 to-amber-600/10',
    client: "Volt Systems Intl",
    services: ["High-Performance Commerce", "Reactive State Mapping", "Interactive Sound Simulation"],
    features: ["Shopping Bag Counter Badge", "Color Swatch Variant Engine", "Pulsing Acoustic Waves"]
  }
];

export const ScrollJourney: React.FC<ScrollJourneyProps> = ({ 
  onScrollUpdate, 
  onActiveProjectUpdate 
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Manage custom high-performance scroll triggers
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const { top, height } = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate total scrolled progress through the entire journey container
      const scrolled = -top;
      const totalScrollable = height - windowHeight;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      
      onScrollUpdate(progress);

      // Map progress to active index (7 sections)
      const sectionProgress = progress * (PROJECTS_DATA.length - 1);
      const index = Math.min(PROJECTS_DATA.length - 1, Math.floor(sectionProgress + 0.5));
      
      if (index !== activeIndex) {
        setActiveIndex(index);
        onActiveProjectUpdate(index);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeIndex, onScrollUpdate, onActiveProjectUpdate]);

  // Handle 3D Tilt on Mouse Move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within element
    const y = e.clientY - rect.top;  // y position within element
    
    // Normalize -0.5 to 0.5
    const xc = (x / rect.width) - 0.5;
    const yc = (y / rect.height) - 0.5;
    
    // Tilt degrees max: 12
    setTilt({
      x: xc * 15,
      y: yc * -15
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const currentProject = PROJECTS_DATA[activeIndex];

  const renderMockup = (type: string) => {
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
    <div 
      ref={containerRef} 
      className="relative w-full z-10"
      style={{ height: `${PROJECTS_DATA.length * 100}vh` }} // 700vh total scroll
    >
      {/* Sticky Scroll Container */}
      <div className="sticky top-0 w-full h-screen flex flex-col justify-between overflow-hidden px-4 md:px-12 py-6 select-none bg-transparent">
        
        {/* Progress bar and small indicator */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-white/5">
          <div 
            className="h-full bg-gradient-to-r from-[#c5a059] via-[#c5a059] to-[#c5a059] transition-all duration-100 shadow-[0_0_8px_#c5a059]"
            style={{ width: `${(activeIndex / (PROJECTS_DATA.length - 1)) * 100}%` }}
          />
        </div>

        {/* Section 1: Dynamic Agency Header metadata info */}
        <div className="flex items-center justify-between z-20 mt-2">
          <div className="flex items-center gap-2">
            <Layout className="w-4 h-4 text-[#c5a059] animate-pulse" />
            <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-[#ece6d9]/60">
              SOLUTIONS SHOWCASE / 0{activeIndex + 1}
            </span>
          </div>
          <div className="text-[10px] md:text-xs font-mono text-[#c5a059]/80 bg-[#c5a059]/5 border border-[#c5a059]/10 rounded-full px-3 py-1 flex items-center gap-1.5 backdrop-blur-md">
            <Cpu className="w-3 h-3 text-[#c5a059] animate-spin-slow" />
            LIVE SIMULATION PROTOCOL
          </div>
        </div>

        {/* Main Grid: Left Details, Right Device Showcase */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-4">
          
          {/* Left Panel: Luxury Typography Content */}
          <div className="col-span-1 lg:col-span-5 flex flex-col justify-center text-left text-cream z-20 max-w-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject.id}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                className="space-y-4"
              >
                {/* Year and category metadata */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059]">
                    {currentProject.year}
                  </span>
                  <span className="text-xs tracking-wider uppercase text-white/50 font-medium">
                    {currentProject.category}
                  </span>
                </div>

                {/* Big Display Title */}
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#ece6d9] leading-tight uppercase font-sans">
                  {currentProject.name}
                </h2>

                {/* Aesthetic Quote Line */}
                <p className="text-sm italic text-[#c5a059] font-serif">
                  "{currentProject.tagline}"
                </p>

                {/* Functional description */}
                <p className="text-xs md:text-sm text-[#ece6d9]/70 leading-relaxed font-sans">
                  {currentProject.description}
                </p>

                {/* Project services & features split */}
                <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-4 text-[11px] md:text-xs">
                  <div>
                    <h4 className="text-[#c5a059] font-mono uppercase tracking-wider mb-1">Scope</h4>
                    <ul className="space-y-1 text-white/60">
                      {currentProject.services.map((svc) => (
                        <li key={svc} className="flex items-center gap-1.5">
                          <Compass className="w-3 h-3 text-[#c5a059]/40 shrink-0" />
                          {svc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[#c5a059] font-mono uppercase tracking-wider mb-1">Highlights</h4>
                    <ul className="space-y-1 text-[#ece6d9]/80 font-medium">
                      {currentProject.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-1.5">
                          <Sparkles className="w-3 h-3 text-[#c5a059] shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Interactive Hints */}
                <div className="pt-2 flex items-center gap-2 text-[10px] text-[#ece6d9]/40 font-mono uppercase">
                  <MousePointer className="w-3.5 h-3.5 text-[#c5a059] animate-bounce" />
                  Hover/Click inside the screen to test micro-interactions
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Panel: Immersive Glass Device with 3D Hover Tilt */}
          <div className="col-span-1 lg:col-span-7 flex items-center justify-center relative z-20">
            {/* Background glowing aura customized by project theme */}
            <div className={`absolute w-[120%] h-[120%] bg-gradient-to-tr ${currentProject.themeColor} blur-3xl rounded-full opacity-30 transition-all duration-700 pointer-events-none`} />

            {/* Simulated Glass Laptop/Browser Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="w-full max-w-xl aspect-[16/10.5] rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
            >
              {/* Device Header Panel (Liquid Glass Address Bar) */}
              <div className="h-9 px-4 flex items-center gap-2 bg-white/5 border-b border-white/5 flex-shrink-0 select-none">
                {/* Simulated window circles */}
                <div className="flex gap-1.5 mr-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60 border border-red-500/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60 border border-yellow-500/20" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60 border border-green-500/20" />
                </div>
                
                {/* Simulated URL input address bar */}
                <div className="flex-1 max-w-md h-5.5 rounded bg-black/30 border border-white/5 flex items-center justify-center text-[10px] text-[#ece6d9]/40 font-mono tracking-wider">
                  https://sunshine.studio/labs/{currentProject.id}
                </div>

                <div className="flex gap-2">
                  <Monitor className="w-3.5 h-3.5 text-white/40" />
                  <Smartphone className="w-3.5 h-3.5 text-white/20" />
                </div>
              </div>

              {/* Viewport Frame for direct mockup interaction */}
              <div className="flex-1 w-full bg-black relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProject.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full"
                  >
                    {renderMockup(currentProject.mockupType)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Section 3: Bottom Scroll Navigation Indicators */}
        <div className="flex items-center justify-between z-20 mb-2">
          <div className="flex items-center gap-1 text-[10px] font-mono text-[#ece6d9]/40">
            <span>SUNSHINE ENGINE V1.0</span>
            <span>•</span>
            <span className="text-[#c5a059]">60 FPS RENDERING</span>
          </div>

          <div className="flex items-center gap-1 text-[10px] font-mono text-[#c5a059] uppercase animate-pulse">
            Scroll to Navigate Showcase <ChevronDown className="w-3 h-3 text-[#c5a059]" />
          </div>

          <div className="flex gap-1.5 text-[10px] font-mono text-[#ece6d9]/40">
            <span>{activeIndex + 1}</span>
            <span>/</span>
            <span>{PROJECTS_DATA.length}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
export default ScrollJourney;
