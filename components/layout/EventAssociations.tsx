// src/components/layout/EventAssociations.tsx
import Image from 'next/image';

// Asset Import (Update with your actual Saksham logo later)
import sakshamImg from '@/assets/saksham.png'; 

export const EventAssociations = () => {
  return (
    <div className="w-full flex flex-col z-30 relative">
      
      {/* 1. ASSOCIATIONS SECTION (Light Background) */}
      <div className="bg-[#FFF9F2] w-full py-12 md:py-16 px-6 lg:px-24">
        {/* Removed gap-10 to prevent conflict with divide-y. Padding handles the spacing now. */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x-2 divide-[#D4AF37]/30">
          
          {/* Saksham Container */}
          {/* Added py-8 on mobile to ensure space on both top and bottom */}
          <div className="flex flex-col items-center justify-center py-8 md:py-0 md:px-8">
            <span className="text-zinc-600 text-sm font-medium mb-3">In Association with</span>
            {/* Image Container for Saksham Logo */}
            <div className="relative w-56 md:w-64 h-20">
              <Image 
                src={sakshamImg} 
                alt="Saksham IIM Raipur" 
                fill 
                className="object-contain" 
              />
            </div>
          </div>

          {/* Rotary Cosmo Divas */}
          <div className="flex flex-col items-center justify-center py-8 md:py-0 md:px-8 text-center">
            <span className="text-zinc-600 text-sm font-medium mb-2">In Association with</span>
            <h3 className="text-[#D4AF37] text-2xl lg:text-3xl font-black uppercase leading-tight tracking-tight">
              Rotary Club of <br /> Raipur Cosmo Divas
            </h3>
          </div>

          {/* Inner Wheel Club */}
          <div className="flex flex-col items-center justify-center py-8 md:py-0 md:px-8 text-center">
            <span className="text-zinc-600 text-sm font-medium mb-2">In Association with</span>
            <h3 className="text-[#D4AF37] text-2xl lg:text-3xl font-black uppercase leading-tight tracking-tight">
              Inner Wheel Club of <br /> Raipur Cosmopolitan
            </h3>
          </div>

        </div>
      </div>

      {/* 2. CONTACT & TEAM SECTION (Dark Background) */}
      <div className="bg-[#0F0E2E] w-full py-12 md:py-16 px-6 lg:px-24 mb-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x-2 divide-zinc-500/50">
          
          {/* Deepak Kedia */}
          <div className="flex flex-col items-center justify-center py-8 md:py-0 md:px-8 text-center">
            <span className="text-[#fcfcfc] text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1">Program Chairmen</span>
            <h4 className="text-[#E32626] text-2xl md:text-3xl font-black uppercase tracking-tight mb-1">Deepak Kedia</h4>
            <p className="text-[#fcfcfc] text-lg md:text-xl font-bold tracking-wide">98274 03533</p>
          </div>

          {/* Dhanraj Banerjee */}
          <div className="flex flex-col items-center justify-center py-8 md:py-0 md:px-8 text-center">
            <span className="text-[#fcfcfc] text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1">Program Chairmen</span>
            <h4 className="text-[#E32626] text-2xl md:text-3xl font-black uppercase tracking-tight mb-1">Dhanraj Banerjee</h4>
            <p className="text-[#fcfcfc] text-lg md:text-xl font-bold tracking-wide">94255 06539</p>
          </div>

          {/* Shubhankar Gupta */}
          <div className="flex flex-col items-center justify-center py-8 md:py-0 md:px-8 text-center">
            <span className="text-[#fcfcfc] text-[10px] md:text-xs font-bold tracking-widest uppercase mb-1">Co-Ordinator</span>
            <h4 className="text-[#E32626] text-2xl md:text-3xl font-black uppercase tracking-tight mb-1">Shubhankar Gupta</h4>
            <p className="text-[#fcfcfc] text-lg md:text-xl font-bold tracking-wide">96293 44485</p>
          </div>

        </div>
      </div>

      {/* 3. ABOUT HERO HEADER */}
      <div className="px-6 max-w-7xl mx-auto mt-10 md:mt-16 mb-16 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-black text-[#050505] uppercase tracking-tighter mb-4 md:mb-6">
          About <span className="text-[#D4AF37]">Cosmo Shine</span>
        </h1>
        <p className="text-zinc-600 text-base md:text-lg lg:text-xl font-medium max-w-3xl mx-auto leading-relaxed px-2">
          Cosmo Shine is Central India's premier inter-school competition, designed to unearth and celebrate raw talent across diverse disciplines. Founded by the Rotary Club of Raipur Cosmopolitan.
        </p>
      </div>

      {/* 4. CONTENT GRID (Image + Text) */}
      <div className="px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center mb-24">
        
        {/* Placeholder Image */}
        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[#0F0E2E] flex items-center justify-center">
            <span className="text-white/20 font-black text-2xl md:text-4xl tracking-widest uppercase">Placeholder</span>
          </div>
        </div>

        {/* Text Details & Stats */}
        <div className="flex flex-col space-y-6">
          <h2 className="text-2xl md:text-3xl font-black text-[#0F0E2E] uppercase tracking-wide">Our Mission</h2>
          <p className="text-zinc-600 text-sm md:text-base leading-relaxed font-medium">
            We believe that true genius exists outside the confines of standard textbooks. Our mission is to provide a colossal platform where students can showcase their intellectual grit, artistic flair, and innovative thinking. 
          </p>
          <p className="text-zinc-600 text-sm md:text-base leading-relaxed font-medium">
            From the strategic silence of the Chess room to the high-stakes pressure of the Shine Tank, every event is meticulously crafted to challenge, inspire, and elevate the youth of Chhattisgarh.
          </p>
          
          <div className="pt-6 border-t border-zinc-200 mt-4">
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              <div>
                <p className="text-3xl md:text-4xl font-black text-[#D4AF37] mb-1 md:mb-2">12+</p>
                <p className="text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-widest">Unique Events</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-black text-[#D4AF37] mb-1 md:mb-2">50+</p>
                <p className="text-[10px] md:text-xs font-bold text-zinc-400 uppercase tracking-widest">Schools Participating</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};