// src/components/layout/EventIndex.tsx
import Link from 'next/link';
import Image from 'next/image';
import { Paperclip } from 'lucide-react'; 

import characterImg from '@/assets/girl-side.png';
// Import the main character specifically for the mobile view
import mainCharacterImg from '@/assets/crepgirl.png'; 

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
    <div className="relative w-full bg-[#FFF9F2] py-24 px-6 lg:px-12 xl:px-20 flex flex-col items-center overflow-hidden min-h-screen">
      
      {/* HEADING CENTERED AT THE TOP */}
      <div className="relative z-20 flex flex-col items-center w-full mb-12">
        <h2 className="text-4xl md:text-5xl font-black text-[#e69806] mb-4 tracking-wide text-center">
          INDEX
        </h2>
        
        <div className="flex items-center gap-2 opacity-70 justify-center">
          <div className="h-[1px] w-16 bg-[#e69806]"></div>
          <div className="w-2.5 h-2.5 rotate-45 bg-[#e69806]"></div>
          <div className="h-[1px] w-16 bg-[#e69806]"></div>
        </div>
      </div>

      {/* 
        🎛️ CONTROL 1: THE GRID WRAPPER
        Removed max-w-7xl. Now it is strictly w-full (100%).
        Switched to `grid-cols-12` so we can control exact widths of the left/right sections.
      */}
      <div className="relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
        
        {/* 
          🎛️ CONTROL 2: THE LIST (LEFT COLUMN)
          - lg:col-span-7 means it takes up 7 out of 12 columns (wider than 50%).
          - If you want it smaller, change to `lg:col-span-6`.
          - If you want to push it to the right, add `lg:ml-10` or `lg:translate-x-10`.
        */}
        <div className="lg:col-span-7 xl:col-span-6 lg:ml-20 w-full flex flex-col justify-center">
          <div className="relative w-full bg-[#FFFCF8] rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-zinc-200">
            
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 drop-shadow-md">
              <Paperclip className="w-14 h-14 text-zinc-400 -rotate-12" strokeWidth={1.5} />
            </div>

            <div className="flex items-center bg-[#0F0E2E] text-white py-5 px-8 font-bold text-lg rounded-t-sm">
              <div className="w-16">No.</div>
              <div className="flex-1 text-[#eab308]">Event Name</div>
              <div className="w-24 text-right hidden sm:block">Register</div>
            </div>

            <div className="flex flex-col pb-4">
              {events.map((event) => (
                <Link 
                  href={`/register?event=${event.slug}`} 
                  key={event.id}
                  className="group flex items-center py-4 px-6 sm:px-8 transition-all duration-300 border-b border-zinc-200 hover:bg-[#FFF4E6]"
                >
                  <div className="w-12 sm:w-16 text-zinc-400 font-bold text-base sm:text-lg group-hover:text-[#D4AF37] transition-colors">
                    {event.id}
                  </div>

                  <div className="w-8 h-8 sm:w-10 sm:h-10 relative mr-4 shrink-0 bg-transparent group-hover:scale-110 transition-transform duration-300">
                    <Image 
                      src={event.icon} 
                      alt={`${event.name} icon`} 
                      fill 
                      className="object-contain" 
                    />
                  </div>
                  
                  <div className="flex-1 text-[#050505] font-black text-base sm:text-lg md:text-xl group-hover:text-[#e69806] transition-colors line-clamp-1">
                    {event.name}
                  </div>
                  
                  <div className="w-16 sm:w-24 flex justify-end">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-zinc-100 flex items-center justify-center group-hover:bg-[#D4AF37] transition-colors duration-300 shadow-sm group-hover:shadow-md">
                      <svg 
                        className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 group-hover:text-white transform transition-all duration-300 group-hover:-rotate-45" 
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

        {/* 
          🎛️ NEW: MOBILE SPECIFIC IMAGE (Visible ONLY on Mobile/Tablets)
          Displays the main character specifically at the bottom of the list on smaller screens.
        */}
        <div className="block lg:hidden relative w-full h-[350px] sm:h-[450px] mt-6 pointer-events-none">
          <Image 
            src={mainCharacterImg} 
            alt="Main Character Mobile" 
            fill 
            className="object-contain object-bottom drop-shadow-2xl" 
          />
        </div>

        {/* 
          🎛️ CONTROL 3: THE IMAGE (RIGHT COLUMN) - (Visible ONLY on Desktop)
          - lg:col-span-5 means it takes up 5 out of 12 columns.
          - To shift the image further right, use `lg:translate-x-12` or `lg:translate-x-24`.
          - `object-right-bottom` anchors the image firmly to the bottom right corner of its column.
        */}
        <div className="hidden lg:block lg:col-span-5 xl:col-span-5 relative w-full h-full min-h-[600px] pointer-events-none lg:translate-x-10">
          <Image 
            src={characterImg} 
            alt="Event Character" 
            fill 
            className="object-contain object-right-bottom drop-shadow-2xl" 
          />
        </div>

      </div>
    </div>
  );
};