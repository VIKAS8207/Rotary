// src/components/layout/EventDetails.tsx
import Image from 'next/image';
import { Calendar, Clock, MapPin } from 'lucide-react'; // Added Lucide icons for a clean look

// Asset Imports - Update these paths with your actual files
import eventImg from '@/assets/shine2026.png'; 
import squareImg from '@/assets/live.png'; 

export const EventDetails = () => {
  return (
    // Changed bg to a soft off-white/beige to match the image vibe, removed borders
    // Added mt-16 to create a gap at the top, and border-t-4 with the new golden hex
    <div className="relative z-20 w-full bg-[#FFF9F2] border-t-4 border-[#D4AF37] py-24 px-8 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Large, Wider Image */}
        {/* Kept exact sizes as requested */}
        <div className="relative w-full aspect-video w-24 h-24 lg:w-[600px] lg:h-[480px] rounded-3xl overflow-hidden">
          <Image 
            src={eventImg} 
            alt="Event Showcase" 
            fill 
            className="object-cover" 
          />
        </div>

        {/* Right Side: Event Content */}
        <div className="flex flex-col space-y-10">
          
          {/* Headline */}
          <div>
            <h2 className="text-5xl lg:text-6xl font-black text-[#050505] uppercase tracking-tighter mb-4">
              Event <span className="text-[#D4AF37]">Details</span>
            </h2>
            <p className="text-zinc-600 text-lg leading-relaxed max-w-md font-medium">
              Join us for the most anticipated inter-school competition in Chhattisgarh. Prepare your skills and mark your calendars.
            </p>
          </div>

          {/* Clean Informational Display (Replaced Buttons) */}
          <div className="flex flex-col gap-6 w-full max-w-xl mt-2 border-l-4 border-[#D4AF37]/30 pl-6 lg:pl-8 py-2">
            
            {/* Date */}
            <div className="flex items-start gap-5">
              <div className="mt-1 w-12 h-12 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Date</p>
                <p className="text-2xl font-black text-[#050505] tracking-tight">Sunday, 6th Sep 2026</p>
              </div>
            </div>

            {/* Time */}
            <div className="flex items-start gap-5">
              <div className="mt-1 w-12 h-12 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Time</p>
                <p className="text-2xl font-black text-[#050505] tracking-tight">Sharp 08 AM</p>
              </div>
            </div>

            {/* Venue */}
            <div className="flex items-start gap-5">
              <div className="mt-1 w-12 h-12 rounded-xl bg-white border border-zinc-200 shadow-sm flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div>
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-1">Venue</p>
                <p className="text-xl md:text-2xl font-black text-[#050505] tracking-tight leading-snug">
                  MAIC College, Samta Colony, Raipur
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Square Image Container - Kept sizes exactly as requested */}
          <div className="relative w-24 h-24 lg:w-30 lg:h-26 overflow-hidden mt-6">
            <Image 
              src={squareImg} 
              alt="Additional Event Info" 
              fill 
              className="object-cover" 
            />
          </div>

        </div>
      </div>
    </div>
  );
};