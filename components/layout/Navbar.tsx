// src/components/layout/Navbar.tsx
'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// Asset Imports
import shineLogo from "@/assets/shinenew1.png";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileEventsOpen, setIsMobileEventsOpen] = useState(false); // Added state for mobile dropdown
  const [isEnglish, setIsEnglish] = useState(true);
  const router = useRouter(); 
  
  // Authentication State
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('school_user_id');
    if (storedUser) setUserId(storedUser);

    const handleAuthChange = () => {
      setUserId(localStorage.getItem('school_user_id'));
    };

    window.addEventListener('auth-change', handleAuthChange);
    return () => window.removeEventListener('auth-change', handleAuthChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('school_user_id');
    setUserId(null);
    window.dispatchEvent(new Event('auth-change'));
    router.push('/'); 
    setIsMobileMenuOpen(false);
  };

  const goldGradientText = "text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728]";
  const goldGradientBg = "bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728]";

  const eventOptions = [
    { name: 'Shine Tank', slug: 'shine-tank' },
    { name: 'Debate', slug: 'debate' },
    { name: 'Group Discussion', slug: 'group-discussion' },
    { name: 'Open Your Mind', slug: 'open-your-mind' },
    { name: 'Mathematical Aptitude', slug: 'mathematical-aptitude' },
    { name: 'Quiz', slug: 'quiz' },
    { name: "Rubik's Cube", slug: 'rubiks-cube' },
    { name: 'Chess', slug: 'chess' },
    { name: 'Group Dance', slug: 'group-dance' },
    { name: 'Rock The Band', slug: 'rock-the-band' },
    { name: 'Drawing', slug: 'drawing' },
    { name: 'Secret Super Star', slug: 'secret-super-star' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F0E2E] h-20">
      <div className="w-full px-4 lg:px-8 h-full flex items-center justify-between relative z-50">
        
        {/* MOBILE: Hamburger Menu Button */}
        <div className="lg:hidden flex-1 flex justify-start">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-2 focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* DESKTOP: Left Navigation Links */}
        <div className="hidden lg:flex flex-1 items-center gap-8 text-sm font-bold tracking-widest text-white uppercase h-full">
          <Link href="/" className="hover:text-gray-300 transition-colors">Home</Link>
          {/* UPDATED: Changed to anchor link /#rules */}
          <Link href="/rules" className="hover:text-gray-300 transition-colors">Rule & Regulations</Link>
          
          {userId && (
            <Link href="/dashboard" className="text-[#D4AF37] hover:text-[#eab308] transition-colors">Dashboard</Link>
          )}
          
          <div className="relative group h-full flex items-center">
            <button className={`${goldGradientText} flex items-center gap-1 uppercase tracking-widest font-bold hover:opacity-80 transition-opacity`}>
              Event
              <svg className="w-4 h-4 text-[#BF953F] transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div className="absolute top-full left-0 mt-[-10px] w-64 bg-white rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.3)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden flex flex-col py-2 border-none">
              {eventOptions.map((opt, idx) => (
                <Link 
                  key={idx} 
                  href={`/register/${opt.slug}`} 
                  className="px-5 py-3 text-zinc-800 text-sm font-bold hover:bg-[#FFF9F2] hover:text-[#D4AF37] transition-colors"
                >
                  {opt.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: Logo */}
        <div className="absolute left-1/2 top-2 -translate-x-1/2 flex items-center justify-center z-50">
          <div className="absolute -top-12 w-[150px] h-[150px] bg-[#0F0E2E] rounded-full -z-10" />
          <Link href="/">
            <div className="relative bg-[#fae8df00] w-[120px] h-[120px] rounded-full overflow-hidden flex items-center justify-center">
              <Image 
                src={shineLogo}
                alt="Shine Logo"
                fill
                priority
                className="object-cover"
              />
            </div>
          </Link>
        </div>

        {/* DESKTOP: Right Navigation Links */}
        <div className="hidden lg:flex flex-1 items-center justify-end gap-6 text-sm font-bold tracking-widest text-white uppercase">
          <Link href="/timetable" className="hover:text-gray-300 transition-colors whitespace-nowrap">Time Table</Link>
          
          
          {userId ? (
            <button onClick={handleLogout} className="text-[#ef4444] hover:text-[#f87171] transition-colors whitespace-nowrap uppercase font-bold tracking-widest">
              Logout
            </button>
          ) : (
            <Link href="/login" className="hover:text-gray-300 transition-colors whitespace-nowrap">Register / Login</Link>
          )}
          
          <div className="flex items-center gap-4 ml-2">
            <button 
              onClick={() => setIsEnglish(!isEnglish)}
              className={`relative overflow-hidden ${goldGradientBg} text-black px-6 py-2.5 rounded-full font-black hover:scale-105 transition-all group min-w-[110px]`}
            >
              <span className="relative z-10">{isEnglish ? 'ENGLISH' : 'HINDI'}</span>
              <div className="absolute top-0 -left-[150%] h-full w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out z-0" />
            </button>
          </div>
        </div>

        {/* MOBILE: Language Toggle */}
        <div className="lg:hidden flex-1 flex justify-end">
          <button 
            onClick={() => setIsEnglish(!isEnglish)}
            className={`relative overflow-hidden ${goldGradientBg} text-black px-4 py-2 rounded-full font-black hover:scale-105 transition-all text-xs`}
          >
            {isEnglish ? 'ENG' : 'HIN'}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-[#0F0E2E] border-t border-white/10 flex flex-col items-center py-8 gap-6 z-40 lg:hidden shadow-2xl overflow-y-auto max-h-[80vh]"
          >
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold tracking-widest uppercase text-lg">Home</Link>
            
            {userId && (
              <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-[#D4AF37] font-bold tracking-widest uppercase text-lg">Dashboard</Link>
            )}

            {/* UPDATED: Changed to anchor link /#rules */}
            <Link href="/rules" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold tracking-widest uppercase text-lg">Event Rules</Link>
            
            {/* MOBILE EVENTS DROPDOWN */}
            <div className="flex flex-col items-center w-full">
              <button 
                onClick={() => setIsMobileEventsOpen(!isMobileEventsOpen)}
                className={`${goldGradientText} font-bold tracking-widest uppercase text-lg flex items-center gap-2`}
              >
                Events
                <svg className={`w-5 h-5 text-[#BF953F] transition-transform duration-300 ${isMobileEventsOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <AnimatePresence>
                {isMobileEventsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="flex flex-col items-center gap-4 overflow-hidden w-full"
                  >
                    {eventOptions.map((opt, idx) => (
                      <Link 
                        key={idx} 
                        href={`/register?event=${opt.slug}`} 
                        onClick={() => { setIsMobileMenuOpen(false); setIsMobileEventsOpen(false); }}
                        className="text-zinc-300 font-bold tracking-wide uppercase text-sm hover:text-[#D4AF37] transition-colors"
                      >
                        {opt.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/timetable" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold tracking-widest uppercase text-lg">Time Table</Link>
            {/* About Us Link has been removed here as requested */}
            
            {userId ? (
              <button onClick={handleLogout} className="text-lg text-[#ef4444] font-bold uppercase tracking-widest mt-2">Logout</button>
            ) : (
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-white font-bold tracking-widest uppercase text-lg">Register / Login</Link>
            )}
            
            <button 
              onClick={() => { setIsEnglish(!isEnglish); setIsMobileMenuOpen(false); }}
              className={`relative overflow-hidden ${goldGradientBg} text-black px-8 py-3 rounded-full font-black active:scale-95 transition-all mt-4`}
            >
              <span className="relative z-10">{isEnglish ? 'SWITCH TO HINDI' : 'SWITCH TO ENGLISH'}</span>
              <div className="absolute top-0 -left-[150%] h-full w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent active:left-[100%] transition-all duration-700 ease-in-out z-0" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};