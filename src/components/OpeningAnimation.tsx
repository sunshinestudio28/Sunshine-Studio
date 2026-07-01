import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface OpeningAnimationProps {
  onComplete: () => void;
}

export const OpeningAnimation: React.FC<OpeningAnimationProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<number>(0);

  useEffect(() => {
    // Stage 0: Initial text fade in
    // Stage 1: Text split + golden ray flare
    // Stage 2: Camera zoom enter + fade out
    const t1 = setTimeout(() => setStage(1), 1200);
    const t2 = setTimeout(() => setStage(2), 2400);
    const t3 = setTimeout(() => {
      onComplete();
    }, 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="opening-loader"
      className="fixed inset-0 bg-[#050505] z-[999] flex flex-col items-center justify-center overflow-hidden select-none"
      initial={{ opacity: 1 }}
      animate={stage === 2 ? { opacity: 0, scale: 1.15 } : { opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Dynamic Golden Background Aura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.1)_0%,transparent_60%)] pointer-events-none" />

      {/* Floating particles inside loader */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#c5a059]"
            style={{
              width: `${Math.random() * 3 + 2}px`,
              height: `${Math.random() * 3 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(1px)',
              animation: `pulse ${Math.random() * 3 + 2}s infinite alternate`
            }}
          />
        ))}
      </div>

      <div className="relative flex flex-col items-center justify-center">
        {/* Top Half text "SUNSHINE" moving UP */}
        <div className="overflow-hidden h-[44px] sm:h-[88px] flex items-end">
          <motion.h1
            className="text-[40px] sm:text-[80px] font-extrabold tracking-[0.25em] leading-none font-sans uppercase"
            style={{ color: '#ece6d9' }}
            initial={{ y: 88 }}
            animate={stage >= 1 ? { y: -15 } : { y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            SUNSHINE
          </motion.h1>
        </div>

        {/* Dynamic Golden Flare line in between */}
        <AnimatePresence>
          {stage === 1 && (
            <motion.div
              className="w-[200px] sm:w-[450px] h-[2px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent relative shadow-[0_0_15px_#c5a059]"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {/* Vertical light ray overlay */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 sm:w-8 h-[60px] sm:h-[120px] bg-gradient-to-t from-transparent via-amber-300/40 to-transparent blur-md rounded-full pointer-events-none" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Half text "STUDIO" moving DOWN */}
        <div className="overflow-hidden h-[44px] sm:h-[88px] flex items-start">
          <motion.h1
            className="text-[40px] sm:text-[80px] font-extrabold tracking-[0.25em] leading-none font-sans uppercase"
            style={{ color: '#ece6d9' }}
            initial={{ y: -88 }}
            animate={stage >= 1 ? { y: 15 } : { y: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            STUDIO
          </motion.h1>
        </div>

        {/* Subtle subheader indicating launch */}
        <motion.div
          className="absolute -bottom-16 flex items-center gap-2 text-xs font-mono uppercase tracking-[0.4em] text-[#c5a059]/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: stage === 0 ? 0.6 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#c5a059] animate-spin-slow" />
          DIGITAL CRAFT
        </motion.div>
      </div>
    </motion.div>
  );
};
