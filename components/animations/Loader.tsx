// src/components/animations/Loader.tsx
'use client';

import { motion } from 'framer-motion';
import { useEffect } from 'react';

export const Loader = ({ onComplete }: { onComplete: () => void }) => {
  
  useEffect(() => {
    // Fast load: trigger the exit after exactly 0.5 seconds (500ms)
    const timer = setTimeout(() => {
      onComplete();
    }, 500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#FFF9F2] via-[#FAE8DF] to-[#f0dacd] overflow-hidden"
      // Exit animation: smooth fade out with a slight blur and scale
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Sleek Minimalist Loading Circle */}
      <motion.div
        className="w-16 h-16 rounded-full border-[4px] border-[#D4AF37]/20 border-t-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.2)]"
        animate={{ rotate: 360 }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </motion.div>
  );
};