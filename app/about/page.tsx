// src/app/about/page.tsx
'use client';

import Image from 'next/image';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FFF9F2] pt-32 pb-20">
      
      {/* Hero Section */}
      <div className="px-6 max-w-7xl mx-auto mb-20 text-center">
        <h1 className="text-5xl md:text-7xl font-black text-[#050505] uppercase tracking-tighter mb-6">
          About <span className="text-[#D4AF37]">Cosmo Shine</span>
        </h1>
        <p className="text-zinc-600 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
          Cosmo Shine is Central India's premier inter-school competition, designed to unearth and celebrate raw talent across diverse disciplines. Founded by the Rotary Club of Raipur Cosmopolitan.
        </p>
      </div>

      {/* Content Grid */}
      <div className="px-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        
        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
          {/* Placeholder for an About Image */}
          <div className="absolute inset-0 bg-[#0F0E2E] flex items-center justify-center">
            <span className="text-white/20 font-black text-4xl tracking-widest uppercase">Placeholder</span>
          </div>
        </div>

        <div className="flex flex-col space-y-6">
          <h2 className="text-3xl font-black text-[#0F0E2E] uppercase tracking-wide">Our Mission</h2>
          <p className="text-zinc-600 leading-relaxed font-medium">
            We believe that true genius exists outside the confines of standard textbooks. Our mission is to provide a colossal platform where students can showcase their intellectual grit, artistic flair, and innovative thinking. 
          </p>
          <p className="text-zinc-600 leading-relaxed font-medium">
            From the strategic silence of the Chess room to the high-stakes pressure of the Shine Tank, every event is meticulously crafted to challenge, inspire, and elevate the youth of Chhattisgarh.
          </p>
          
          <div className="pt-6 border-t border-zinc-200">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-black text-[#D4AF37] mb-2">12+</p>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Unique Events</p>
              </div>
              <div>
                <p className="text-4xl font-black text-[#D4AF37] mb-2">50+</p>
                <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Schools Participating</p>
              </div>
            </div>
          </div>
        </div>

      </div>

    </main>
  );
}