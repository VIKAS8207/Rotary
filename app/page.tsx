// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { Loader } from '@/components/animations/Loader';
import { EventDetails } from '@/components/layout/EventDetails'; // Import your new component

// Asset Imports
import topImage from '@/assets/rotary.png';
import bottomImage from '@/assets/mats.png';
import characterImg from '@/assets/crepboy.png';
import mainBgImg from '@/assets/bgimage.jpg'; // <-- ADD YOUR FULL WIDTH BG IMAGE HERE
import { Rules } from '@/components/layout/Rules';
import { EventIndex } from '@/components/layout/EventIndex';
import { EventAssociations } from '@/components/layout/EventAssociations';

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
    <main className="relative bg-[#050505]">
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
              className="sticky top-0 w-full h-screen bg-[#FAE8DF] overflow-hidden z-10 flex items-center" 
            >
              
              {/* BACKGROUND EFFECTS */}

              {/* NEW: Full Height/Width BG Image - Change opacity-20 to control visibility */}
              <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
                <Image 
                  src={mainBgImg} 
                  alt="Main Background" 
                  fill 
                  className="object-cover" 
                  priority
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#fdceb7] via-transparent to-transparent z-0 pointer-events-none" />
              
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

              <div className="relative z-10 w-full h-full flex justify-between items-center">
                
                {/* LEFT COLUMN SYSTEM */}
                <div className="flex flex-col items-center justify-center w-1/2 lg:w-7/12 pl-4 lg:pl-24">
                  
                  <div className="relative w-[280px] lg:w-[380px] h-[80px] mb-2">
                    <Image 
                      src={topImage} 
                      alt="Top Branding" 
                      fill 
                      className="object-contain object-center" 
                    />
                  </div>

                  <div className="flex flex-col z-20 mb-6">
                    <h1 className="text-[3rem] md:text-[4rem] lg:text-[4.5rem] xl:text-[5.5rem] font-black text-center text-[#0f3781] leading-[0.95] tracking-tighter uppercase drop-shadow-sm">
                      ROTARY CLUB OF <br />
                      {/* CHANGED TO GOLD GRADIENT */}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#F7A523] to-[#B38728]">RAIPUR COSMOPOLITAN</span>
                    </h1>
                  </div>

                  <div className="relative w-[250px] lg:w-[350px] h-[90px] mb-4">
                    <Image 
                      src={bottomImage} 
                      alt="Bottom Branding" 
                      fill 
                      className="object-contain object-center" 
                    />
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-[2px] w-8 md:w-16 bg-[#050505]/40 rounded-full"></div>
                    <span className="text-[#050505] text-sm md:text-base font-medium tracking-wide">Presents</span>
                    <div className="h-[2px] w-8 md:w-16 bg-[#050505]/40 rounded-full"></div>
                  </div>

                  <div className="flex flex-col z-20 text-center">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-[3rem] font-black leading-[1.1]">
                      <span className="text-[#050505] font-semibold text-xl md:text-2xl lg:text-3xl tracking-tight">
                        Chhattisgarh's Biggest
                      </span> 
                      <br />
                      {/* CHANGED TO GOLD GRADIENT */}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#F7A523] to-[#B38728] tracking-tighter">
                        Inter School Competition
                      </span>
                    </h2>
                  </div>

                </div>

                <div className="absolute right-0 bottom-0 w-[55vw] max-w-[850px] h-[90vh] z-20 pointer-events-none">
                  <div className="relative w-full h-full">
                    <Image 
                      src={characterImg} 
                      alt="Main Character" 
                      fill 
                      className="object-contain object-bottom object-right"
                      priority 
                    />
                  </div>
                </div>

              </div>
            </motion.div>

            {/* LOWER CONTENT SECTIONS */}
            <div className="relative z-20 w-full flex flex-col bg-[#FFF9F2] shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
              <EventDetails />
              <EventAssociations />
              <EventIndex />
              <Rules />
            </div>

          </>
        )}
      </AnimatePresence>
    </main>
  );
}