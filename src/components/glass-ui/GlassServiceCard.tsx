import React from 'react';
import { LucideIcon, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { GlassCard } from './GlassCard';

export interface ServiceSpec {
  title: string;
  metricLabel?: string;
  metricValue?: number; // 0 - 100 for a progress bar
}

export interface GlassServiceCardProps {
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  specs: ServiceSpec[];
  onEngage?: () => void;
  badgeText?: string;
  themeColor?: string; // Hex or rgb glow color
}

export const GlassServiceCard: React.FC<GlassServiceCardProps> = ({
  title,
  tagline,
  description,
  icon: Icon,
  specs,
  onEngage,
  badgeText,
  themeColor = 'rgba(197, 160, 89, 0.15)',
}) => {
  return (
    <GlassCard
      hoverGlowColor={themeColor}
      className="h-full flex flex-col justify-between"
      warpIntensity={20}
    >
      <div className="space-y-4">
        {/* Top bar with icon & badge */}
        <div className="flex items-center justify-between">
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/8 text-[#ece6d9] shadow-inner">
            <Icon className="w-5 h-5 text-[#c5a059]" />
          </div>
          {badgeText && (
            <span className="text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/20 text-[#c5a059] uppercase">
              {badgeText}
            </span>
          )}
        </div>

        {/* Card Title & Description */}
        <div className="space-y-1">
          <h3 className="text-xl font-extrabold tracking-tight text-[#ece6d9] uppercase font-sans">
            {title}
          </h3>
          <p className="text-xs font-serif italic text-[#c5a059]">
            "{tagline}"
          </p>
          <p className="text-xs text-[#ece6d9]/60 leading-relaxed pt-1 font-sans">
            {description}
          </p>
        </div>

        {/* Specs List with Visual Progress Bars */}
        <div className="pt-3 border-t border-white/5 space-y-3">
          <div className="text-[10px] font-mono text-[#ece6d9]/40 uppercase tracking-widest flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#c5a059]" />
            SPECIFICATIONS & CALIBRATION
          </div>
          <div className="space-y-2.5">
            {specs.map((spec, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-[#ece6d9]/80">{spec.title}</span>
                  {spec.metricLabel && (
                    <span className="text-[#c5a059] font-bold">{spec.metricLabel}</span>
                  )}
                </div>
                {spec.metricValue !== undefined && (
                  <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#c5a059]/60 to-[#c5a059] rounded-full"
                      style={{ width: `${spec.metricValue}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Engage Button */}
      <div className="pt-5 mt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>99.8% SCORE</span>
        </div>
        <button
          onClick={onEngage}
          className="px-4 py-1.5 rounded-full bg-white/5 hover:bg-[#c5a059] border border-white/10 hover:border-transparent text-white hover:text-black text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer hover:scale-102 active:scale-95"
        >
          <span>ENGAGE</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </GlassCard>
  );
};
