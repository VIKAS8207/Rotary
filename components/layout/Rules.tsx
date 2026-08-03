// src/components/layout/Rules.tsx
import Image from 'next/image';

// Import the character for the left side
import characterImg from '@/assets/crepgirl.png';

export const Rules = () => {
  const rules = [
    <>Events are divided into 2 section (Middle & Senior)</>,
    <><strong>Middle Section</strong> is from Class VI to VIII and <strong>Senior section</strong> is from class IX to XII.</>,
    <>All registrations have to be done online on <strong className="text-[#e69806]">shine.rotarycosmo.org</strong> webpage. Entries can ONLY be done by designated school Co-Ordinator/Teacher only.</>,
    <>Entries received directly from school shall only be entertained. No entries will be taken on spot at the venue on event day.</>,
    <>Last date of registration is <strong>25th August 2026</strong></>,
    <>All media/songs/tracks/presentations have to uploaded on the <strong>"Upload Media"</strong> section on the registration website link given above</>,
    <>There will be 3 categories of prizes 1st, 2nd & 3rd for each event in respective sections.</>,
    <>Participants must report at the venue <strong>30min prior</strong> schedule start time of competition.</>,
    <>Student participating in multiple events must check the time table of events in order to avoid time clash between their respective events.</>,
    <>Students must attend the event <strong>in their school uniform</strong> (Except Dance Participants)</>,
    <>Organizing committee will decide the course of action in case of any dispute and committee/jury decision will be final decision.</>,
    <><strong>"School of the School"</strong> award will be decided on the basis of maximum event participation, student discipline at venue and maximum winners from the school</>,
    <>Use of <strong>Electronic/Mobile/Tabs not allowed</strong> and anyone found using will be disqualified</>
  ];

  return (
    <div className="relative w-full bg-[#FFF9F2] pt-20 pb-0 lg:py-24 px-6 lg:px-12 flex flex-col lg:flex-row justify-end items-center overflow-hidden min-h-[90vh]">
      
      {/* DESKTOP VIEW: Character Image Anchored to Bottom Left */}
      <div className="hidden lg:block absolute left-[-5%] lg:left-10 xl:left-40 bottom-0 w-[55vw] max-w-[650px] h-[95vh] z-10 pointer-events-none">
        <div className="relative w-full h-full">
          <Image 
            src={characterImg} 
            alt="Rules Character" 
            fill 
            className="object-contain object-bottom object-left drop-shadow-2xl" 
          />
        </div>
      </div>

      {/* The "Paper" Note on the Right */}
      <div className="relative z-20 w-full lg:w-7/12 max-w-4xl bg-[#FFFCF8] rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-zinc-200 p-8 md:p-14 lg:mr-10 xl:mr-20">
        
        {/* Decorative Tape Element at the Top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-4 w-32 h-8 bg-[#D4AF37]/30 shadow-sm rotate-[-2deg] backdrop-blur-sm"></div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-black text-[#e69806] mb-4 text-center mt-4">
          Basic Rules & Guidelines
        </h2>
        
        {/* Diamond Ornament */}
        <div className="flex justify-center items-center gap-2 mb-10 opacity-70">
          <div className="h-[2px] w-12 bg-[#e69806]"></div>
          <div className="w-3 h-3 rotate-45 bg-[#e69806]"></div>
          <div className="h-[2px] w-12 bg-[#e69806]"></div>
        </div>

        {/* Rules List */}
        <ul className="flex flex-col space-y-5 w-full text-sm md:text-base lg:text-lg text-[#050505] font-medium leading-relaxed">
          {rules.map((rule, index) => (
            <li key={index} className="flex items-start gap-4">
              <span className="mt-2 w-2 h-2 bg-[#D4AF37] rounded-full shrink-0 shadow-sm"></span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>

      </div>

      {/* MOBILE VIEW: Character Image Below Rules */}
      {/* Only visible on mobile/tablet (hidden on lg: screens) */}
      <div className="block lg:hidden relative w-full h-[400px] sm:h-[500px] mt-10 pointer-events-none">
        <Image 
          src={characterImg} 
          alt="Rules Character Mobile" 
          fill 
          className="object-contain object-bottom drop-shadow-2xl" 
        />
      </div>

    </div>
  );
};