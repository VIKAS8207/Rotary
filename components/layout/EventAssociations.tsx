// src/components/layout/EventAssociations.tsx
import Image from 'next/image';

// Asset Import (Update with your actual Saksham logo later)
import sakshamImg from '@/assets/saksham.png'; 

export const EventAssociations = () => {
  return (
    <div className="w-full flex flex-col z-30 relative">
      
      {/* 1. ASSOCIATIONS SECTION (Light Background) */}
      <div className="bg-[#FFF9F2] w-full py-16 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 divide-y md:divide-y-0 md:divide-x-2 divide-[#D4AF37]/30">
          
          {/* Saksham Container */}
          <div className="flex flex-col items-center justify-center pt-6 md:pt-0 md:px-8">
            <span className="text-zinc-600 text-sm font-medium mb-3">In Association with</span>
            {/* Image Container for Saksham Logo */}
            <div className="relative w-64 h-20">
              <Image 
                src={sakshamImg} 
                alt="Saksham IIM Raipur" 
                fill 
                className="object-contain" 
              />
            </div>
          </div>

          {/* Rotary Cosmo Divas */}
          <div className="flex flex-col items-center justify-center pt-10 md:pt-0 md:px-8 text-center">
            <span className="text-zinc-600 text-sm font-medium mb-2">In Association with</span>
            <h3 className="text-[#D4AF37] text-2xl lg:text-3xl font-black uppercase leading-tight tracking-tight">
              Rotary Club of <br /> Raipur Cosmo Divas
            </h3>
          </div>

          {/* Inner Wheel Club */}
          <div className="flex flex-col items-center justify-center pt-10 md:pt-0 md:px-8 text-center">
            <span className="text-zinc-600 text-sm font-medium mb-2">In Association with</span>
            <h3 className="text-[#D4AF37] text-2xl lg:text-3xl font-black uppercase leading-tight tracking-tight">
              Inner Wheel Club of <br /> Raipur Cosmopolitan
            </h3>
          </div>

        </div>
      </div>

      {/* 2. ANNEXURE BANNER SECTION (Dark Blue Background) */}
      <div className="bg-[#0F0E2E] w-full py-16 md:py-24 px-6 flex flex-col items-center justify-center text-center shadow-inner">
        <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-black text-white uppercase tracking-tighter leading-none mb-2">
          Cosmo Shine 2026
        </h1>
        <h2 className="text-6xl md:text-8xl lg:text-[8rem] font-black text-[#eab308] uppercase tracking-tighter leading-none">
          Annexure
        </h2>
      </div>

      {/* 3. CONTACT & TEAM SECTION (Light Background) */}
      <div className="bg-[#FFF9F2] w-full py-16 px-6 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 divide-y md:divide-y-0 md:divide-x-2 divide-zinc-300">
          
          {/* Deepak Kedia */}
          <div className="flex flex-col items-center justify-center pt-6 md:pt-0 md:px-8 text-center">
            <span className="text-[#050505] text-xs font-bold tracking-widest uppercase mb-1">Program Chairmen</span>
            <h4 className="text-[#E32626] text-2xl md:text-3xl font-black uppercase tracking-tight mb-1">Deepak Kedia</h4>
            <p className="text-[#050505] text-xl font-bold tracking-wide">98274 03533</p>
          </div>

          {/* Dhanraj Banerjee */}
          <div className="flex flex-col items-center justify-center pt-10 md:pt-0 md:px-8 text-center">
            <span className="text-[#050505] text-xs font-bold tracking-widest uppercase mb-1">Program Chairmen</span>
            <h4 className="text-[#E32626] text-2xl md:text-3xl font-black uppercase tracking-tight mb-1">Dhanraj Banerjee</h4>
            <p className="text-[#050505] text-xl font-bold tracking-wide">94255 06539</p>
          </div>

          {/* Shubhankar Gupta */}
          <div className="flex flex-col items-center justify-center pt-10 md:pt-0 md:px-8 text-center">
            <span className="text-[#050505] text-xs font-bold tracking-widest uppercase mb-1">Co-Ordinator</span>
            <h4 className="text-[#E32626] text-2xl md:text-3xl font-black uppercase tracking-tight mb-1">Shubhankar Gupta</h4>
            <p className="text-[#050505] text-xl font-bold tracking-wide">96293 44485</p>
          </div>

        </div>
      </div>

    </div>
  );
};