import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Sliders, Layers, Eye, Zap, Compass, 
  ExternalLink, Maximize2, ShieldCheck, Mail, ArrowRight,
  Code, AppWindow, Cpu, MousePointer, Laptop, CheckCircle
} from 'lucide-react';

import { GlassCard } from './GlassCard';
import { GlassNavbar } from './GlassNavbar';
import { GlassModal } from './GlassModal';
import { GlassServiceCard } from './GlassServiceCard';
import { GlassPortfolioCard } from './GlassPortfolioCard';

export const GlassPlayground: React.FC = () => {
  // Playground Customization States
  const [blurLevel, setBlurLevel] = useState<number>(24); // px
  const [opacityLevel, setOpacityLevel] = useState<number>(0.03); // decimal
  const [warpIntensity, setWarpIntensity] = useState<number>(25); // px scale
  const [tiltEnabled, setTiltEnabled] = useState<boolean>(true);
  const [warpEnabled, setWarpEnabled] = useState<boolean>(true);
  const [activeColor, setActiveColor] = useState<string>('gold'); // gold | cyber | lime | crimson
  
  // Use Case Tab selection
  const [activeTab, setActiveTab] = useState<'services' | 'portfolio' | 'navbar' | 'modal'>('services');
  
  // Modal Activation State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalDemoCompleted, setModalDemoCompleted] = useState<boolean>(false);

  // Theme presets lookup
  const colorPresets = {
    gold: {
      label: 'Cosmic Gold',
      glow: 'rgba(197, 160, 89, 0.05)',
      hoverGlow: 'rgba(197, 160, 89, 0.15)',
      accentClass: 'text-[#c5a059]',
      bgAccent: 'bg-[#c5a059]',
      borderAccent: 'border-[#c5a059]/30',
      shadowAccent: 'shadow-[#c5a059]/10'
    },
    cyber: {
      label: 'Cyber Blue',
      glow: 'rgba(59, 130, 246, 0.05)',
      hoverGlow: 'rgba(59, 130, 246, 0.18)',
      accentClass: 'text-blue-400',
      bgAccent: 'bg-blue-500',
      borderAccent: 'border-blue-500/30',
      shadowAccent: 'shadow-blue-500/10'
    },
    lime: {
      label: 'Acid Lime',
      glow: 'rgba(132, 204, 22, 0.04)',
      hoverGlow: 'rgba(132, 204, 22, 0.15)',
      accentClass: 'text-lime-400',
      bgAccent: 'bg-lime-400',
      borderAccent: 'border-lime-400/30',
      shadowAccent: 'shadow-lime-400/10'
    },
    crimson: {
      label: 'Hot Crimson',
      glow: 'rgba(239, 68, 68, 0.05)',
      hoverGlow: 'rgba(239, 68, 68, 0.16)',
      accentClass: 'text-rose-400',
      bgAccent: 'bg-rose-500',
      borderAccent: 'border-rose-500/30',
      shadowAccent: 'shadow-rose-500/10'
    }
  };

  const selectedColor = colorPresets[activeColor as keyof typeof colorPresets];

  // Dynamic style object based on state
  const customGlassStyle = {
    backdropFilter: `blur(${blurLevel}px)`,
    WebkitBackdropFilter: `blur(${blurLevel}px)`,
    backgroundColor: `rgba(255, 255, 255, ${opacityLevel})`,
  };

  // Service Use Case Data
  const servicesDemo = [
    {
      title: 'Cinematic 3D WebGL',
      tagline: 'Immersive Real-Time Fluidics',
      description: 'Dynamic WebGL fluid sims, custom vertex warps, and micro-particle architectures engineered to capture and lock consumer attention.',
      icon: Cpu,
      specs: [
        { title: 'Interactive Frames / s', metricLabel: '90 FPS', metricValue: 90 },
        { title: 'WebGL Shader Pipelines', metricLabel: '12 Pipes', metricValue: 80 },
        { title: 'Haptic User Retention', metricLabel: '+42%', metricValue: 95 }
      ],
      badge: 'PROTOTYPE_ENG'
    },
    {
      title: 'Conversion Mechanics',
      tagline: 'Precision Brand Acceleration',
      description: 'Deploying high-speed single-page sales channels. We optimize the cognitive path to purchase with buttery interactive milestones.',
      icon: Zap,
      specs: [
        { title: 'Time-to-Interactive (TTI)', metricLabel: '180ms', metricValue: 98 },
        { title: 'Lead Funnel Velocity', metricLabel: 'Sovereign', metricValue: 85 },
        { title: 'Awwwards Design Score', metricLabel: '9.21/10', metricValue: 92 }
      ],
      badge: 'MARKET_FLOW'
    }
  ];

  // Portfolio Use Case Data
  const portfolioDemo = [
    {
      title: "Maison d'Orum",
      category: 'Gastronomy Menu',
      year: '2026',
      tagline: 'Thermodynamic Extraction Labs',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
      client: 'Orum Roasters',
      services: ['Front-end', 'WebGL Shaders'],
      metrics: [
        { label: 'Avg Session Length', value: '4m 12s' },
        { label: 'Conversion Lift', value: '+35%' }
      ]
    },
    {
      title: 'Nexus Residences',
      category: 'Elite Real Estate',
      year: '2026',
      tagline: 'Sovereign Clifftop Glasshouses',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80',
      client: 'Nexus Group',
      services: ['UI Strategy', 'Leads System'],
      metrics: [
        { label: 'Flight Bookings', value: '412 / mo' },
        { label: 'Lead Velocity', value: 'Luxe Rate' }
      ]
    }
  ];

  // Dummy Nav items for navbar demo
  const navItems = [
    { label: 'Showcase', id: 'showcase' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Labs', id: 'labs' },
    { label: 'Contact', id: 'contact' }
  ];
  const [demoActiveNav, setDemoActiveNav] = useState('portfolio');

  return (
    <section id="liquid-glass-system" className="relative w-full py-24 px-4 md:px-12 bg-transparent z-10 select-none overflow-hidden font-sans">
      
      {/* Decorative Golden Ambient Lighting Backlighting */}
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-[#c5a059]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[450px] h-[450px] bg-white/3 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Title */}
      <div className="max-w-4xl mx-auto text-center mb-16 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded-full text-xs font-mono text-[#c5a059]">
          <Layers className="w-3.5 h-3.5 animate-pulse" /> REUSABLE UI ARCHITECTURE
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-[#ece6d9] tracking-tight uppercase">
          Liquid Glass UI System
        </h2>
        <p className="text-sm md:text-base text-[#ece6d9]/60 max-w-xl mx-auto leading-relaxed">
          Experience our modular, custom glassmorphism components. Live-tune physical assets inspired by Apple Vision Pro transparent depth coordinates.
        </p>
      </div>

      {/* Unified Playground Split Panel Layout */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL (4 cols): Control Desk & Sliders */}
        <div className="lg:col-span-4 space-y-6">
          <GlassCard 
            enableWarp={false}
            shineInterval={0}
            className="border-white/10 bg-black/40 backdrop-blur-xl"
          >
            <div className="space-y-6">
              {/* Panel Header */}
              <div className="flex items-center gap-2 pb-3 border-b border-white/5">
                <Sliders className="w-4 h-4 text-[#c5a059]" />
                <h3 className="text-sm font-mono uppercase tracking-widest text-[#ece6d9] font-bold">
                  System Calibration
                </h3>
              </div>

              {/* Sliders Configuration */}
              <div className="space-y-4">
                
                {/* Backdrop Blur Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-[#ece6d9]/60 uppercase tracking-wider">Backdrop Blur</span>
                    <span className="text-[#c5a059] font-bold">{blurLevel}px</span>
                  </div>
                  <input 
                    type="range" 
                    min="4" 
                    max="40" 
                    value={blurLevel} 
                    onChange={(e) => setBlurLevel(Number(e.target.value))}
                    className="w-full accent-[#c5a059] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Glass Layer Opacity Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-[#ece6d9]/60 uppercase tracking-wider">Glass Layer Opacity</span>
                    <span className="text-[#c5a059] font-bold">{(opacityLevel * 100).toFixed(0)}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="15" 
                    value={opacityLevel * 100} 
                    onChange={(e) => setOpacityLevel(Number(e.target.value) / 100)}
                    className="w-full accent-[#c5a059] h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Warp Intensity Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-[#ece6d9]/60 uppercase tracking-wider">Liquid Warp Scale</span>
                    <span className="text-[#c5a059] font-bold">{warpIntensity}px</span>
                  </div>
                  <input 
                    type="range" 
                    min="5" 
                    max="50" 
                    value={warpIntensity} 
                    onChange={(e) => setWarpIntensity(Number(e.target.value))}
                    disabled={!warpEnabled}
                    className={`w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer ${
                      warpEnabled ? 'accent-[#c5a059]' : 'opacity-30 cursor-not-allowed'
                    }`}
                  />
                </div>

                {/* Toggles */}
                <div className="pt-3 border-t border-white/5 space-y-3">
                  {/* 3D Tilt Toggle */}
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-[11px] font-mono text-[#ece6d9]/70 group-hover:text-[#ece6d9] uppercase tracking-wider">
                      Enable 3D Card Tilt
                    </span>
                    <input 
                      type="checkbox" 
                      checked={tiltEnabled}
                      onChange={() => setTiltEnabled(!tiltEnabled)}
                      className="w-3.5 h-3.5 rounded border-white/10 bg-black text-[#c5a059] focus:ring-0 cursor-pointer accent-[#c5a059]"
                    />
                  </label>

                  {/* Liquid Warp Toggle */}
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-[11px] font-mono text-[#ece6d9]/70 group-hover:text-[#ece6d9] uppercase tracking-wider">
                      Liquid Warp Hover
                    </span>
                    <input 
                      type="checkbox" 
                      checked={warpEnabled}
                      onChange={() => setWarpEnabled(!warpEnabled)}
                      className="w-3.5 h-3.5 rounded border-white/10 bg-black text-[#c5a059] focus:ring-0 cursor-pointer accent-[#c5a059]"
                    />
                  </label>
                </div>

                {/* Accent Color Preset Selectors */}
                <div className="pt-4 border-t border-white/5 space-y-2.5">
                  <div className="text-[10px] font-mono text-[#ece6d9]/40 uppercase tracking-widest">
                    Hover Color Glow Accent
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {Object.keys(colorPresets).map((preset) => {
                      const details = colorPresets[preset as keyof typeof colorPresets];
                      const active = activeColor === preset;
                      return (
                        <button
                          key={preset}
                          onClick={() => setActiveColor(preset)}
                          className={`py-2 rounded-xl text-[10px] font-mono tracking-wide uppercase transition-all duration-300 border flex flex-col items-center gap-1.5 cursor-pointer ${
                            active
                              ? `${details.borderAccent} bg-white/[0.04] text-white font-bold`
                              : 'bg-black/20 border-white/5 text-slate-500 hover:text-white/80'
                          }`}
                        >
                          <span className={`w-2.5 h-2.5 rounded-full ${details.bgAccent}`} />
                          <span className="text-[8px] truncate max-w-full">{preset}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Developer specifications metrics */}
              <div className="bg-[#c5a059]/5 border border-[#c5a059]/10 rounded-2xl p-4 space-y-2 font-mono text-[10px] text-slate-400">
                <div className="flex justify-between">
                  <span>RENDER ENGINE:</span>
                  <span className="text-[#c5a059] font-bold">VITE + GSAP</span>
                </div>
                <div className="flex justify-between">
                  <span>HAPTIC DELAY:</span>
                  <span className="text-emerald-400 font-bold">0.02s LATENCY</span>
                </div>
                <div className="flex justify-between">
                  <span>BLUR FILTER:</span>
                  <span>ACCELERATED_GPU</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* RIGHT PANEL (8 cols): Interactive Preview and Tabs */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Use Case Tabs selector Header */}
          <div className="flex gap-2 p-1.5 bg-black/35 rounded-2xl border border-white/8 backdrop-blur-xl">
            {(['services', 'portfolio', 'navbar', 'modal'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 text-center py-2.5 rounded-xl text-[10px] font-mono tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  activeTab === tab
                    ? 'bg-white/[0.05] text-[#c5a059] border border-[#c5a059]/25 font-bold shadow-lg shadow-black/20'
                    : 'text-[#ece6d9]/50 hover:text-[#ece6d9] hover:bg-white/[0.01]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Core Playground View Frame */}
          <div className="relative min-h-[460px] p-6 md:p-10 rounded-3xl bg-radial-gradient from-white/[0.02] to-transparent border border-white/5 bg-black/15 backdrop-blur-md flex flex-col justify-center items-center overflow-hidden">
            
            {/* Visual reference line grids representing design structure */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 opacity-5 pointer-events-none">
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} className="border border-white" />
              ))}
            </div>

            {/* Simulated monitor frame top details */}
            <div className="absolute top-3 left-4 flex gap-1.5 items-center text-[8px] font-mono tracking-wider text-slate-500">
              <span className="w-2 h-2 rounded-full bg-red-500/30 animate-pulse" />
              <span>LIVE VIEWPORT SIMULATOR</span>
            </div>

            {/* Dynamic Rendering of selected Tab Use Cases with customized settings */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full flex justify-center items-center"
              >
                {/* 1. SERVICE CARDS PREVIEW */}
                {activeTab === 'services' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    {servicesDemo.map((item, index) => (
                      <div key={index} style={customGlassStyle} className="rounded-3xl">
                        <GlassServiceCard
                          title={item.title}
                          tagline={item.tagline}
                          description={item.description}
                          icon={item.icon}
                          specs={item.specs}
                          badgeText={item.badge}
                          themeColor={selectedColor.hoverGlow}
                          onEngage={() => alert(`Engaging ${item.title} sequence...`)}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* 2. PORTFOLIO CARDS PREVIEW */}
                {activeTab === 'portfolio' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    {portfolioDemo.map((item, index) => (
                      <div key={index} className="w-full">
                        <GlassPortfolioCard
                          title={item.title}
                          category={item.category}
                          year={item.year}
                          tagline={item.tagline}
                          image={item.image}
                          client={item.client}
                          services={item.services}
                          metrics={item.metrics}
                          accentColor={selectedColor.hoverGlow}
                          onDetailsClick={() => alert(`Reviewing complete case study for ${item.title}...`)}
                        />
                      </div>
                    ))}
                  </div>
                )}

                {/* 3. NAVBAR GLASS PREVIEW */}
                {activeTab === 'navbar' && (
                  <div className="w-full space-y-8 py-6 text-center">
                    <p className="text-xs text-[#ece6d9]/60 max-w-md mx-auto leading-relaxed">
                      Floating Glass bar mounts layout highlights with spring physics. Click navigation options to see morphing slider states.
                    </p>
                    
                    {/* Simulated Navbar mount */}
                    <div className="relative py-12 px-2 bg-white/[0.01] border border-white/5 rounded-2xl overflow-hidden w-full max-w-xl mx-auto shadow-inner flex items-center justify-center">
                      <div className="absolute top-0 inset-x-0 h-full bg-radial-gradient from-blue-500/5 to-transparent pointer-events-none" />
                      <div style={customGlassStyle} className="rounded-2xl w-full">
                        <GlassNavbar
                          items={navItems}
                          activeId={demoActiveNav}
                          onItemSelect={(id) => setDemoActiveNav(id)}
                          logoText="GLASS"
                          rightElement={
                            <button className="px-4 py-1.5 bg-[#c5a059] text-black font-mono font-black text-[9px] tracking-widest rounded-xl hover:scale-102 active:scale-95 transition-all">
                              SECURE
                            </button>
                          }
                        />
                      </div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-500 flex gap-2 justify-center">
                      <MousePointer className="w-3.5 h-3.5 text-[#c5a059]" />
                      <span>CURRENTLY ACTIVE ANCHOR: <span className="text-white font-bold">{demoActiveNav.toUpperCase()}</span></span>
                    </div>
                  </div>
                )}

                {/* 4. LAYERED MODAL GLASS PREVIEW */}
                {activeTab === 'modal' && (
                  <div className="w-full text-center space-y-6 max-w-md">
                    <Laptop className="w-12 h-12 text-[#c5a059] mx-auto animate-bounce" />
                    
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-[#ece6d9] uppercase tracking-tight font-sans">
                        Layered Glass Modal
                      </h3>
                      <p className="text-xs text-[#ece6d9]/60 leading-relaxed font-sans">
                        Experience an immersive viewport dialog with ultra-blur. Features spring-based scale expansions, haptic scroll controls, and custom CTA dispatch.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsModalOpen(true)}
                      className={`px-8 py-3.5 rounded-full ${selectedColor.bgAccent} text-black font-mono font-black text-xs uppercase tracking-widest hover:scale-103 active:scale-97 transition-all flex items-center gap-2 mx-auto shadow-lg ${selectedColor.shadowAccent}`}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      DISPATCH GLASS DIALOG
                    </button>

                    {modalDemoCompleted && (
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 justify-center">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>MODAL CYCLE DISPATCH COMPLETED</span>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Interactive hints footer */}
          <div className="flex justify-between items-center text-[10px] font-mono text-[#ece6d9]/40 border-t border-white/5 pt-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>BLUR COMPILER ENGINE v1.2</span>
            </div>
            <div className="flex items-center gap-1.5 animate-pulse">
              <span>TEST HOVER STATES TO SEE LIQUID REFRACTION</span>
            </div>
          </div>

        </div>

      </div>

      {/* Layered Glass Modal Mount */}
      <div style={customGlassStyle}>
        <GlassModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setModalDemoCompleted(true);
          }}
          title="GLASS ARCHITECT ENGINE"
          subtitle="System Calibration Portal"
          maxWidth="md"
        >
          <div className="space-y-6">
            
            {/* Intro paragraph */}
            <p className="text-sm text-[#ece6d9]/80 font-sans leading-relaxed">
              You are accessing the Sunshine Digital Lab's glass render sequence. This dialog compiles fully accelerated system-wide hardware backdrop blur overlays to maintain beautiful structural hierarchies.
            </p>

            {/* Grid display showing current state */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 font-mono text-xs text-left pt-2">
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
                <span className="text-[#ece6d9]/40 block mb-1 uppercase text-[9px]">Backdrop blur</span>
                <span className="text-[#c5a059] font-bold text-base">{blurLevel}px</span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
                <span className="text-[#ece6d9]/40 block mb-1 uppercase text-[9px]">Glass density</span>
                <span className="text-[#c5a059] font-bold text-base">{(opacityLevel*100).toFixed(0)}%</span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 col-span-2 md:col-span-1">
                <span className="text-[#ece6d9]/40 block mb-1 uppercase text-[9px]">Warp scale</span>
                <span className="text-[#c5a059] font-bold text-base">{warpIntensity}px</span>
              </div>
            </div>

            {/* Secondary features outline list */}
            <div className="space-y-2 text-left pt-2">
              <h4 className="text-xs font-mono font-bold uppercase text-[#c5a059] tracking-wider">
                System Advantages
              </h4>
              <ul className="space-y-2.5 text-xs text-[#ece6d9]/70">
                <li className="flex items-start gap-2.5">
                  <span className="p-0.5 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#c5a059]" />
                  </span>
                  <span><strong>Apple Vision Pro aesthetics</strong>: Achieves unmatched optical realism, combining high levels of layered blurring, soft shadow mapping, and dynamic cursor backlights.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="p-0.5 bg-[#c5a059]/10 border border-[#c5a059]/20 rounded mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#c5a059]" />
                  </span>
                  <span><strong>Liquid Glass bending</strong>: On hover, the layout elements deform beautifully like moving water, returning seamlessly to perfect geometry on mouse leave.</span>
                </li>
              </ul>
            </div>

            {/* Custom confirmation action buttons inside dialog */}
            <div className="pt-4 border-t border-white/5 flex gap-3 justify-end">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setModalDemoCompleted(true);
                }}
                className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#ece6d9] text-xs font-mono font-bold tracking-wider uppercase cursor-pointer"
              >
                Close Portal
              </button>
              <button
                onClick={() => {
                  alert("Saving Sunshine Glass settings as global variables...");
                  setIsModalOpen(false);
                  setModalDemoCompleted(true);
                }}
                className={`px-5 py-2 rounded-xl ${selectedColor.bgAccent} text-black text-xs font-mono font-bold tracking-wider uppercase hover:scale-102 active:scale-95 transition-all cursor-pointer`}
              >
                Apply Parameters
              </button>
            </div>

          </div>
        </GlassModal>
      </div>

    </section>
  );
};
