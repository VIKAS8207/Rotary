// src/components/layout/EventDetails.tsx
import Image from 'next/image';
import { Calendar, Clock, MapPin } from 'lucide-react'; 

// Asset Imports - Update these paths with your actual files
import eventImg from '@/assets/shine2026.png'; 
import squareImg from '@/assets/live.png'; 

export const EventDetails = () => {
  return (
    <div className="relative z-20 w-full bg-[#FFF9F2] border-t-4 border-[#D4AF37] py-16 lg:py-24 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Side: Large, Wider Image */}
        {/* Changed to w-full aspect-video h-auto to ensure perfect ratio on ALL screens. 
            Using object-contain ensures the whole image is visible. */}
        <div className="relative w-full aspect-video lg:w-[600px] lg:h-[480px] rounded-3xl overflow-hidden flex items-center justify-center bg-white/50">
          <Image 
            src={eventImg} 
            alt="Event Showcase" 
            fill 
            className="object-contain p-2" 
          />
        </div>

        {/* Right Side: Event Content */}
        <div className="flex flex-col space-y-8 lg:space-y-10">
          
          {/* Headline */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#050505] uppercase tracking-tighter mb-4">
              Event <span className="text-[#D4AF37]">Details</span>
            </h2>
            <p className="text-zinc-600 text-base md:text-lg leading-relaxed max-w-md mx-auto lg:mx-0 font-medium">
              Join us for the most anticipated inter-school competition in Chhattisgarh. Prepare your skills and mark your calendars.
            </p>
          </div>

          {/* Clean Informational Display */}
          <div className="flex flex-col gap-6 w-full max-w-xl mx-auto lg:mx-0 mt-2 border-l-4 border-[#D4AF37]/30 pl-6 lg:pl-8 py-2">
            
            {/* Date */}
            <div className="flex items-start gap-4 md:gap-5">
              <div className="mt-1 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Date</p>
                <p className="text-xl md:text-2xl font-black text-[#050505] tracking-tight">Sunday, 6th Sep 2026</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-4 md:gap-5">
              <div className="mt-1 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Time</p>
                <p className="text-xl md:text-2xl font-black text-[#050505] tracking-tight">Sharp 08 AM</p>
              </div>
            </div>

            {/* Venue */}
            <div className="flex items-start gap-4 md:gap-5">
              <div className="mt-1 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Venue</p>
                <p className="text-lg md:text-2xl font-black text-[#050505] tracking-tight leading-snug">
                  MAIC College, Samta Colony, Raipur
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Square Image Container */}
          {/* Wrapped in a flex container that centers on mobile (justify-center) and aligns left on desktop (lg:justify-start) */}
          <div className="flex w-full justify-center lg:justify-start mt-6">
            <div className="relative w-24 h-24 lg:w-32 lg:h-32 overflow-hidden shrink-0">
              <Image 
                src={squareImg} 
                alt="Additional Event Info" 
                fill 
                className="object-contain" 
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};