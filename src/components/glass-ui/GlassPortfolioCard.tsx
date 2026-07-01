import React, { useState } from 'react';
import { ExternalLink, Award, Sparkles, Compass } from 'lucide-react';
import { GlassCard } from './GlassCard';

export interface GlassPortfolioCardProps {
  title: string;
  category: string;
  year: string;
  tagline: string;
  image: string;
  client: string;
  services: string[];
  metrics: { label: string; value: string }[];
  onDetailsClick?: () => void;
  accentColor?: string;
}

export const GlassPortfolioCard: React.FC<GlassPortfolioCardProps> = ({
  title,
  category,
  year,
  tagline,
  image,
  client,
  services,
  metrics,
  onDetailsClick,
  accentColor = 'rgba(197, 160, 89, 0.25)',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-3xl overflow-hidden aspect-[4/3] group cursor-pointer border border-white/5 hover:border-white/12 transition-colors duration-500 shadow-2xl"
      onClick={onDetailsClick}
    >
      {/* Background Image with Zoom & Parallax */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          src={image}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] scale-[1.03] group-hover:scale-[1.12]"
        />
        {/* Soft, dark gradient vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 group-hover:via-black/25 transition-all duration-700" />
      </div>

      {/* Static corner Year & Badge */}
      <div className="absolute top-4 left-4 z-20 flex gap-2">
        <span className="text-[10px] font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[#ece6d9] uppercase">
          {year}
        </span>
        <span className="text-[10px] font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-[#c5a059]/80 backdrop-blur-md text-black font-extrabold uppercase">
          {category}
        </span>
      </div>

      {/* Glass Overlay Card: Slides up from bottom on hover or rests elegantly */}
      <div className="absolute inset-x-4 bottom-4 z-20 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] translate-y-1 group-hover:translate-y-0">
        <GlassCard
          enableTilt={false}
          enableWarp={false}
          shineInterval={0} // Disable shine sweep inside portfolio overlay to avoid overlay clutter
          className="!p-5 bg-black/45 backdrop-blur-xl border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.5)] group-hover:border-[#c5a059]/30 transition-colors"
        >
          <div className="space-y-3.5">
            {/* Title Block */}
            <div className="space-y-0.5">
              <h3 className="text-xl font-black text-white uppercase tracking-tight font-sans">
                {title}
              </h3>
              <p className="text-[11px] font-serif italic text-[#c5a059]">
                "{tagline}"
              </p>
            </div>

            {/* Metrics display block (Reveals on hover for dense details) */}
            <div className="h-0 group-hover:h-12 overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out flex gap-4 border-t border-white/5 pt-0 group-hover:pt-2">
              {metrics.map((metric, idx) => (
                <div key={idx} className="flex-1">
                  <div className="text-[8px] font-mono uppercase tracking-wider text-white/40">{metric.label}</div>
                  <div className="text-sm font-bold text-white font-mono tracking-wide">{metric.value}</div>
                </div>
              ))}
            </div>

            {/* Bottom Row: Client info and CTA trigger */}
            <div className="flex items-center justify-between border-t border-white/5 pt-2">
              <div className="text-[10px] font-mono text-[#ece6d9]/40 flex items-center gap-1.5">
                <Compass className="w-3 h-3 text-[#c5a059]" />
                <span>CLIENT / {client}</span>
              </div>
              
              <div className="flex items-center gap-1 text-[10px] text-[#c5a059] font-mono font-bold group-hover:translate-x-1 transition-transform duration-300">
                <span>ENGAGE STUDY</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Background light gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#c5a059]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
    </div>
  );
};
