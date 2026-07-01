import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';

export interface NavItem {
  label: string;
  id: string;
}

export interface GlassNavbarProps {
  items: NavItem[];
  activeId: string;
  onItemSelect: (id: string) => void;
  logoText?: string;
  rightElement?: React.ReactNode;
}

export const GlassNavbar: React.FC<GlassNavbarProps> = ({
  items,
  activeId,
  onItemSelect,
  logoText = 'SUNSHINE',
  rightElement,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 w-full z-50 px-4 md:px-8 pointer-events-none"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between p-2 rounded-2xl bg-black/15 backdrop-blur-xl border border-white/8 shadow-[0_15px_35px_-10px_rgba(0,0,0,0.6)] pointer-events-auto relative overflow-hidden">
        {/* Subtle decorative internal sheen */}
        <div className="absolute inset-[1px] rounded-[15px] border border-white/[0.03] pointer-events-none mix-blend-overlay" />
        
        {/* Logo and Brand */}
        <div 
          onClick={() => onItemSelect('hero')}
          className="flex items-center gap-2 cursor-pointer group px-3 py-1.5"
        >
          <div className="w-6.5 h-6.5 bg-[#c5a059] rounded-full flex items-center justify-center text-black font-black text-xs shadow-[0_0_15px_rgba(197,160,89,0.35)] group-hover:scale-105 transition-transform">
            S
          </div>
          <div>
            <span className="font-extrabold text-xs tracking-[0.25em] text-[#ece6d9] group-hover:text-[#c5a059] transition-colors">
              {logoText}
            </span>
            <span className="text-[8px] font-mono block text-[#ece6d9]/40 tracking-widest leading-none mt-0.5">
              LAB SYSTEM
            </span>
          </div>
        </div>

        {/* Desktop Navigation Items */}
        <nav className="hidden md:flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.01] border border-white/[0.03]">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onItemSelect(item.id)}
                className={`relative px-4 py-2 text-[10px] font-mono tracking-widest uppercase transition-all duration-300 rounded-lg cursor-pointer ${
                  isActive 
                    ? 'text-[#ece6d9] font-bold' 
                    : 'text-[#ece6d9]/50 hover:text-[#ece6d9]/90'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBackground"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-white/[0.04] border border-white/8 shadow-[0_2px_10px_rgba(0,0,0,0.2)] rounded-lg pointer-events-none"
                    style={{ mixBlendMode: 'normal' }}
                  >
                    <div className="absolute -bottom-[1px] left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059]/40 to-transparent shadow-[0_-2px_6px_rgba(197,160,89,0.5)]" />
                  </motion.div>
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Element & Mobile Trigger */}
        <div className="flex items-center gap-2">
          {rightElement && (
            <div className="hidden md:block">
              {rightElement}
            </div>
          )}

          {/* Compact Mobile Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/8 text-[#ece6d9]/80 hover:text-[#ece6d9] transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu using AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-18 left-4 right-4 bg-[#0d0d0d]/90 backdrop-blur-2xl border border-white/8 rounded-2xl p-4 flex flex-col gap-3 shadow-2xl pointer-events-auto"
          >
            <div className="flex flex-col gap-1">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onItemSelect(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl font-mono text-[11px] tracking-widest uppercase transition-all flex items-center justify-between ${
                      isActive 
                        ? 'bg-white/[0.05] text-[#c5a059] border border-[#c5a059]/15' 
                        : 'text-[#ece6d9]/60 hover:bg-white/[0.02] hover:text-[#ece6d9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <Sparkles className={`w-3 h-3 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                  </button>
                );
              })}
            </div>
            
            {rightElement && (
              <div className="pt-3 border-t border-white/5 flex justify-center">
                {rightElement}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
