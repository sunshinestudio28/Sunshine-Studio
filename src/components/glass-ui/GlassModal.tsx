import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ShieldCheck } from 'lucide-react';

export interface GlassModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
  footerActions?: React.ReactNode;
}

export const GlassModal: React.FC<GlassModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 'md',
  footerActions,
}) => {
  // Prevent background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const widthClasses = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 overflow-hidden select-none">
          {/* 1. Backdrop Blur Overlay with elastic fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-2xl cursor-pointer"
          />

          {/* 2. Glassmorphism layered content card */}
          <motion.div
            initial={{ scale: 0.92, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 15, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className={`relative w-full ${widthClasses[maxWidth]} bg-white/[0.02] border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col max-h-[85vh] shadow-[0_30px_70px_rgba(0,0,0,0.8)] overflow-hidden`}
          >
            {/* Subtle decorative internal border highlight */}
            <div className="absolute inset-[1px] rounded-[23px] border border-white/[0.03] pointer-events-none mix-blend-overlay" />
            
            {/* High-End Backlight Orb */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#c5a059]/10 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-white/5 blur-3xl rounded-full pointer-events-none" />

            {/* Header section */}
            <div className="flex items-start justify-between pb-4 border-b border-white/8 z-10">
              <div className="space-y-1">
                {subtitle && (
                  <div className="flex items-center gap-1 text-[9px] font-mono tracking-widest text-[#c5a059] uppercase">
                    <Sparkles className="w-3 h-3 text-[#c5a059] animate-pulse" />
                    {subtitle}
                  </div>
                )}
                <h3 className="text-xl md:text-2xl font-black text-[#ece6d9] tracking-tight uppercase leading-tight font-sans">
                  {title}
                </h3>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-[#ece6d9]/60 hover:text-[#ece6d9] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Children/Contents Area */}
            <div className="flex-1 overflow-y-auto py-5 pr-1 md:pr-2 text-xs md:text-sm text-[#ece6d9]/70 leading-relaxed z-10 custom-scroll">
              {children}
            </div>

            {/* Footer Section (If provided, or default secure guarantee) */}
            <div className="pt-4 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4 z-10">
              {footerActions ? (
                <div className="w-full flex justify-end gap-3">
                  {footerActions}
                </div>
              ) : (
                <div className="w-full bg-[#c5a059]/5 border border-[#c5a059]/10 rounded-xl p-3 flex items-start gap-2.5 text-[11px] text-[#c5a059]/80 leading-relaxed">
                  <ShieldCheck className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-bold text-[#ece6d9] block mb-0.5">Verified SECURE Sandbox</span>
                    Sunshine Digital Lab guarantee. Highly encrypted, sandboxed viewport, smooth Haptic execution sequence.
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
