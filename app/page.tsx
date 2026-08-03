// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { Loader } from '@/components/animations/Loader';
import { EventDetails } from '@/components/layout/EventDetails';
import { EventIndex } from '@/components/layout/EventIndex';
import { EventAssociations } from '@/components/layout/EventAssociations';

// Asset Imports
import topImage from '@/assets/rotary.png';
import bottomImage from '@/assets/mats.png';
import characterImg from '@/assets/crepboy.png';
import mainBgImg from '@/assets/bgimage.jpg';

interface Sparkle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const generatedSparkles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 25 + 15, 
      duration: Math.random() * 6 + 4,
      delay: Math.random() * 5, 
    }));
    setSparkles(generatedSparkles);
  }, []);

  return (
    <main className="relative bg-[#050505] overflow-x-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Loader key="loader" onComplete={() => setIsLoading(false)} />
        ) : (
          <>
            {/* HERO SECTION */}
            <motion.div
              key="main-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              // FIXED: relative on mobile for normal scroll, fixed on lg screens for slide-up animation
              className="relative lg:fixed top-0 w-full h-[100dvh] bg-[#FAE8DF] overflow-hidden z-10 flex flex-col lg:flex-row items-center justify-start lg:justify-between" 
            >
              
              {/* BACKGROUND EFFECTS */}
              <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
                <Image 
                  src={mainBgImg} 
                  alt="Main Background" 
                  fill 
                  className="object-cover" 
                  priority
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#fdceb7]/80 lg:from-[#fdceb7] via-transparent to-transparent z-0 pointer-events-none" />
              
              {/* Rising Twinkle System */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                {sparkles.map((sparkle) => (
                  <motion.div
                    key={sparkle.id}
                    className="absolute bottom-[-50px]"
                    style={{ left: sparkle.left, width: sparkle.size, height: sparkle.size }}
                    animate={{ 
                      y: ['0vh', '-120vh'], 
                      opacity: [0, 1, 1, 0],
                      scale: [0.5, 1, 0.8, 1.2] 
                    }}
                    transition={{ 
                      duration: sparkle.duration, 
                      repeat: Infinity, 
                      delay: sparkle.delay,
                      ease: 'linear'
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                      <path d="M12 0C12 0 12 9 6 12C12 15 12 24 12 24C12 24 12 15 18 12C12 9 12 0 12 0Z" fill="#eab308" />
                    </svg>
                  </motion.div>
                ))}
              </div>

              {/* --- TOP/LEFT COLUMN: TEXT & LOGOS --- */}
              <div className="relative z-20 w-full lg:w-7/12 flex flex-col items-center justify-center px-6 lg:px-0 lg:pl-16 xl:pl-24 h-[55vh] lg:h-full pt-6 lg:pt-0">
                
                {/* Responsive Rotary Logo (Centered) */}
                <div className="relative w-[180px] sm:w-[280px] lg:w-[380px] h-[50px] sm:h-[80px] mb-4 lg:mb-2">
                  <Image 
                    src={topImage} 
                    alt="Top Branding" 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>

                {/* Responsive Main Title (Centered) */}
                <div className="flex flex-col z-20 mb-6 lg:mb-6 w-full">
                  <h1 className="text-[2.2rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[4.5rem] xl:text-[5.5rem] font-black text-center text-[#0f3781] leading-[1.05] lg:leading-[0.95] tracking-tighter uppercase drop-shadow-sm">
                    ROTARY CLUB OF <br className="hidden lg:block"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#F7A523] to-[#B38728]">
                      RAIPUR COSMOPOLITAN
                    </span>
                  </h1>
                </div>

                {/* Responsive MATS Logo (Centered) */}
                <div className="relative w-[160px] sm:w-[250px] lg:w-[350px] h-[55px] sm:h-[90px] mb-6 lg:mb-4">
                  <Image 
                    src={bottomImage} 
                    alt="Bottom Branding" 
                    fill 
                    className="object-contain object-center" 
                  />
                </div>

                {/* Presents Divider (Centered) */}
                <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 lg:mb-4 w-full">
                  <div className="h-[2px] w-10 sm:w-16 bg-[#050505]/40 rounded-full"></div>
                  <span className="text-[#050505] text-[10px] sm:text-sm md:text-base font-bold tracking-widest uppercase">Presents</span>
                  <div className="h-[2px] w-10 sm:w-16 bg-[#050505]/40 rounded-full"></div>
                </div>

                {/* Responsive Subtitle (Centered) */}
                <div className="flex flex-col z-20 text-center w-full">
                  <h2 className="font-black leading-[1.2] lg:leading-[1.1]">
                    <span className="text-[#050505] font-semibold text-lg sm:text-2xl md:text-3xl tracking-tight block mb-1 lg:mb-0">
                      Chhattisgarh's Biggest
                    </span> 
                    <span className="text-2xl sm:text-4xl md:text-5xl xl:text-[3rem] text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#F7A523] to-[#B38728] tracking-tighter">
                      Inter School Competition
                    </span>
                  </h2>
                </div>

              </div>

              {/* --- BOTTOM/RIGHT COLUMN: CHARACTER IMAGE --- */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-auto lg:right-[-2%] lg:translate-x-0 w-[95vw] sm:w-[75vw] lg:w-[55vw] max-w-[500px] lg:max-w-[850px] h-[45vh] lg:h-[90vh] z-10 pointer-events-none">
                <div className="relative w-full h-full">
                  <Image 
                    src={characterImg} 
                    alt="Main Character" 
                    fill 
                    className="object-contain object-bottom lg:object-right-bottom drop-shadow-2xl"
                    priority 
                  />
                </div>
              </div>

            </motion.div>

            {/* LOWER CONTENT SECTIONS */}
            {/* FIXED: mt-0 on mobile for normal scrolling, mt-[100dvh] on large screens for slide-up animation */}
            <div className="relative z-20 mt-0 lg:mt-[100dvh] w-full flex flex-col bg-[#FFF9F2] shadow-[0_-10px_40px_rgba(0,0,0,0.15)]">
              <EventDetails />
              <EventAssociations />
              <EventIndex />
            </div>

          </>
        )}
      </AnimatePresence>
    </main>
  );
}