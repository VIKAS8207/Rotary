// src/components/layout/EventIndex.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Paperclip } from 'lucide-react'; // Implemented Lucide React for the clip

// Decorative placeholders for the scattered images (Update with your actual assets)
import decor1 from '@/assets/chessboard.png';
import decor6 from '@/assets/guitar.png';
import decor2 from '@/assets/mic.png';
import decor3 from '@/assets/price.png';
import decor4 from '@/assets/pencil.png';
import decor5 from '@/assets/math.png';

// --- NEW: 12 Event Icon Imports (Update these paths to match your actual files) ---
import icon1 from '@/assets/brain.png';
import icon2 from '@/assets/arguing.png';
import icon3 from '@/assets/group-discussion.png';
import icon4 from '@/assets/mind.png';
import icon5 from '@/assets/math-icon.png';
import icon6 from '@/assets/quiz.png';
import icon7 from '@/assets/cubelelo.png';
import icon8 from '@/assets/chesslogo.png';
import icon9 from '@/assets/dancing.png';
import icon10 from '@/assets/electric-guitar.png';
import icon11 from '@/assets/drawing.png';
import icon12 from '@/assets/star.png';

export const EventIndex = () => {
  // Added the specific 'icon' property to each event object
  const events = [
    { id: '01', name: 'Shine Tank', slug: 'shine-tank', icon: icon1 },
    { id: '02', name: 'Debate', slug: 'debate', icon: icon2 },
    { id: '03', name: 'Group Discussion', slug: 'group-discussion', icon: icon3 },
    { id: '04', name: 'Open Your Mind', slug: 'open-your-mind', icon: icon4 },
    { id: '05', name: 'Mathematical Aptitude', slug: 'mathematical-aptitude', icon: icon5 },
    { id: '06', name: 'Quiz', slug: 'quiz', icon: icon6 },
    { id: '07', name: "Rubik's Cube", slug: 'rubiks-cube', icon: icon7 },
    { id: '08', name: 'Chess', slug: 'chess', icon: icon8 },
    { id: '09', name: 'Group Dance', slug: 'group-dance', icon: icon9 },
    { id: '10', name: 'Rock The Band', slug: 'rock-the-band', icon: icon10 },
    { id: '11', name: 'Drawing', slug: 'drawing', icon: icon11 },
    { id: '12', name: 'Secret Super Star', slug: 'secret-super-star', icon: icon12 },
  ];

  return (
    <div className="relative w-full bg-[#FFF9F2] py-32 overflow-hidden flex justify-center">
      
      {/* --- SCATTERED DECORATIVE IMAGE CONTAINERS --- */}
      
      {/* Top Left - Chess */}
      <div className="absolute top-10 left-[-2%] lg:left-4 w-32 h-32 md:w-[350px] md:h-[350px] -rotate-20  hover:opacity-100 transition-all duration-300 hover:scale-110 hover:-rotate-6 z-0 pointer-events-none">
        <Image src={decor1} alt="Decoration 1" fill className="object-contain drop-shadow-2xl" />
      </div>

      {/* Bottom Left - guitar */}
      <div className="absolute top-150 left-[-5%] lg:left-58 w-24 h-24 md:w-[340px] md:h-[340px] rotate-12  hover:opacity-100 transition-all duration-300 hover:scale-110 hover:rotate-0 z-21 pointer-events-none">
        <Image src={decor6} alt="Decoration 2" fill className="object-contain drop-shadow-2xl" />
      </div>
      
      {/* Bottom Left - Mic */}
      <div className="absolute bottom-20 left-[-5%] lg:left-10 w-24 h-24 md:w-[280px] md:h-[280px] rotate-12  hover:opacity-100 transition-all duration-300 hover:scale-110 hover:rotate-0 z-0 pointer-events-none">
        <Image src={decor2} alt="Decoration 2" fill className="object-contain drop-shadow-2xl" />
      </div>
      
      {/* Middle Right - Price */}
      <div className="absolute top-1/2 -translate-y-1/2 right-[-5%] lg:right-[-5%] w-32 h-32 md:w-[450px] md:h-[450px] -rotate-6 opacity-90 hover:opacity-100 transition-all duration-300 hover:scale-110 hover:rotate-0 z-0 pointer-events-none">
        <Image src={decor3} alt="Decoration 3" fill className="object-contain drop-shadow-2xl" />
      </div>
      
      {/* Top Right - Pencil */}
      <div className="absolute top-16 right-[-2%] lg:right-80 w-20 h-20 md:w-[240px] md:h-[240px] rotate-12 hover:opacity-100 transition-all duration-300 hover:scale-110 hover:rotate-2 z-21 pointer-events-none">
        <Image src={decor4} alt="Decoration 4" fill className="object-contain drop-shadow-2xl" />
      </div>
      
      {/* Bottom Right - Math */}
      <div className="absolute bottom-10 right-[-5%] lg:right-50 w-32 h-32 md:w-[260px] md:h-[260px] rotate-[40deg]  hover:opacity-100 transition-all duration-300 hover:scale-110 hover:rotate-6 z-0 pointer-events-none">
        <Image src={decor5} alt="Decoration 5" fill className="object-contain drop-shadow-2xl" />
      </div>

      {/* --- MAIN INDEX CONTENT --- */}
      <div className="relative z-10 max-w-4xl w-full px-6 flex flex-col items-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-black text-[#e69806] mb-4 text-center tracking-wide">
          INDEX
        </h2>
        
        {/* Diamond Ornament */}
        <div className="flex items-center gap-2 mb-10 opacity-70">
          <div className="h-[1px] w-16 bg-[#e69806]"></div>
          <div className="w-2.5 h-2.5 rotate-45 bg-[#e69806]"></div>
          <div className="h-[1px] w-16 bg-[#e69806]"></div>
        </div>

        {/* PAPER NOTE CONTAINER */}
        <div className="relative w-full bg-[#FFFCF8] rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-zinc-200 mt-4">
          
          {/* Lucide Paperclip Icon */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 drop-shadow-md">
            <Paperclip className="w-14 h-14 text-zinc-400 -rotate-12" strokeWidth={1.5} />
          </div>

          {/* Table Header (Styled like the top of a document) */}
          <div className="flex items-center bg-[#0F0E2E] text-white py-5 px-8 font-bold text-lg rounded-t-sm">
            <div className="w-16">No.</div>
            <div className="flex-1 text-[#eab308]">Event Name</div>
            <div className="w-24 text-right">Register</div>
          </div>

          {/* Table Rows (The lined paper effect) */}
          <div className="flex flex-col pb-4">
            {events.map((event) => (
              <Link 
                href={`/register/${event.slug}`} 
                key={event.id}
                className="group flex items-center py-4 px-8 transition-all duration-300 border-b border-zinc-200 hover:bg-[#FFF4E6]"
              >
                {/* ID Number */}
                <div className="w-16 text-zinc-400 font-bold text-lg group-hover:text-[#D4AF37] transition-colors">
                  {event.id}
                </div>

                {/* Event Icon Container */}
                <div className="w-10 h-10 relative mr-4 shrink-0 bg-transparent group-hover:scale-110 transition-transform duration-300">
                  <Image 
                    src={event.icon} 
                    alt={`${event.name} icon`} 
                    fill 
                    className="object-contain" 
                  />
                </div>
                
                {/* Event Name */}
                <div className="flex-1 text-[#050505] font-black text-lg md:text-xl group-hover:text-[#e69806] transition-colors">
                  {event.name}
                </div>
                
                {/* Animated Arrow Button */}
                <div className="w-24 flex justify-end">
                  <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300 shadow-sm group-hover:shadow-md">
                    <svg 
                      className="w-5 h-5 text-zinc-400 group-hover:text-white transform transition-all duration-300 group-hover:-rotate-45" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};