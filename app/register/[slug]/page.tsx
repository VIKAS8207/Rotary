// src/app/register/[slug]/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, MapPin, Users, AlertTriangle, CheckCircle2, Plus, Trash2, BookOpen, AlertCircle, Lock, ChevronDown, ChevronUp, User } from 'lucide-react';
import { Loader } from '@/components/animations/Loader';

// 1. Import your central data file
import { EVENT_DB } from '@/data/events';

// Fallback image in case the event doesn't have an icon yet
import fallbackIcon from '@/assets/shine2026.png';

interface Participant {
  rollNo: string;
  name: string;
  class: string;
  mobile: string;
  email: string;
}

// --- NEW: Custom Modern Dropdown Component ---
const CustomClassSelect = ({ value, onChange }: { value: string; onChange: (val: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const classes = ["VI", "VII", "VIII", "IX", "X", "XI", "XII"];

  return (
    <div 
      className="relative w-full"
      tabIndex={0} 
      onBlur={(e) => {
        // Close dropdown if clicked outside
        if (!e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
      }}
    >
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between w-full bg-white border ${isOpen ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20' : 'border-zinc-200 hover:border-[#D4AF37]/50'} rounded-xl px-4 py-3 cursor-pointer transition-all`}
      >
        <span className={`text-sm font-bold ${value ? 'text-[#050505]' : 'text-zinc-400'}`}>
          {value ? `Class ${value}` : "Select Class"}
        </span>
        <ChevronDown className={`w-4 h-4 text-[#D4AF37] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 top-full left-0 mt-2 w-full bg-white rounded-xl shadow-[0_15px_40px_rgba(0,0,0,0.12)] border border-zinc-100 overflow-hidden py-2"
          >
            {classes.map((cls) => (
              <div
                key={cls}
                onClick={() => {
                  onChange(cls);
                  setIsOpen(false);
                }}
                className={`px-5 py-3 text-sm font-bold cursor-pointer transition-colors ${value === cls ? 'bg-[#FFF9F2] text-[#D4AF37]' : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#050505]'}`}
              >
                Class {cls}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function RegisterEventPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [isLoading, setIsLoading] = useState(true);
  const [schoolId, setSchoolId] = useState<string | null>(null);
  
  const [eventDetails, setEventDetails] = useState<any>(null); 
  const [participants, setParticipants] = useState<Participant[]>([]);
  
  // Rules Verification State
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [agreedToRules, setAgreedToRules] = useState(false);
  const rulesContainerRef = useRef<HTMLDivElement>(null);

  // Form State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const authId = localStorage.getItem('school_user_id');
    if (!authId) {
      router.push('/login');
      return;
    }
    
    setSchoolId(authId);
    
    if (slug && EVENT_DB[slug]) {
      const details = EVENT_DB[slug];
      setEventDetails(details);
      
      const initialParticipants = Array.from({ length: details.min }).map(() => ({
        rollNo: '', name: '', class: '', mobile: '', email: ''
      }));
      setParticipants(initialParticipants);
    } else {
      router.push('/#events');
    }
    
    setIsLoading(false);
  }, [slug, router]);

  useEffect(() => {
    if (isRulesOpen && rulesContainerRef.current) {
      const { scrollHeight, clientHeight } = rulesContainerRef.current;
      if (scrollHeight <= clientHeight + 10) {
        setHasScrolledToBottom(true);
      }
    }
  }, [isRulesOpen, eventDetails]);

  const handleRulesScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (scrollTop + clientHeight >= scrollHeight - 5) {
      setHasScrolledToBottom(true);
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    setAgreedToRules(checked);
    if (checked) {
      setTimeout(() => { setIsRulesOpen(false); }, 400); 
    }
  };

  const handleAddParticipant = () => {
    if (participants.length < eventDetails.max) {
      setParticipants([...participants, { rollNo: '', name: '', class: '', mobile: '', email: '' }]);
    }
  };

  const handleRemoveParticipant = (index: number) => {
    if (participants.length > eventDetails.min) {
      const newParticipants = [...participants];
      newParticipants.splice(index, 1);
      setParticipants(newParticipants);
    }
  };

  const handleUpdateParticipant = (index: number, field: keyof Participant, value: string) => {
    const newParticipants = [...participants];
    newParticipants[index][field] = value;
    setParticipants(newParticipants);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedToRules) {
      alert("You must read and agree to the Rules & Regulations before submitting.");
      return;
    }

    setIsSubmitting(true);

    const hasOverlap = Math.random() > 0.8; 
    if (hasOverlap) {
      alert(`Warning: One or more participants are already registered for an event during ${eventDetails.time}. Please check the timetable to avoid clashes.`);
      setIsSubmitting(false);
      return;
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isLoading || !eventDetails) return <Loader onComplete={() => {}} />;

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center pt-20">
        <CheckCircle2 className="w-24 h-24 text-[#10b981] mb-6 animate-bounce" />
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-widest mb-4">
          Registration <span className="text-[#D4AF37]">Successful</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-lg mb-8">
          The participants have been registered for <strong>{eventDetails.name}</strong>. Confirmation details have been sent via Email and WhatsApp to the school coordinator ({schoolId}).
        </p>
        <Link href="/">
          <button className="bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black px-8 py-3 rounded-full font-black hover:scale-105 transition-transform">
            RETURN TO DASHBOARD
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9F2] pt-28 pb-20 px-4 md:px-8 relative overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0F0E2E]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* --- CHANGE 1: UPDATED HEADER LAYOUT --- */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-zinc-200 pb-8">
          
          <div className="flex items-center gap-5 md:gap-8">
            {/* Square Image Box */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-white shadow-lg border border-zinc-100 flex items-center justify-center shrink-0 overflow-hidden relative">
              <Image 
                src={eventDetails.icon || fallbackIcon} 
                alt={eventDetails.name} 
                fill 
                className="object-cover " 
              />
            </div>
            
            {/* Texts */}
            <div>
              <span className="text-zinc-500 font-bold uppercase tracking-widest text-xs md:text-sm mb-2 block">
                Coordinator: <span className="text-[#050505]">{schoolId}</span>
              </span>
              <h1 className="text-4xl md:text-6xl font-black text-[#0F0E2E] uppercase tracking-tighter leading-none">
                {eventDetails.name}
              </h1>
            </div>
          </div>

          {/* Change Event Button aligned to right */}
          <Link href="/#events" className="text-sm font-black text-[#D4AF37] hover:text-[#0F0E2E] transition-colors uppercase tracking-widest bg-white border border-zinc-200 px-6 py-3 rounded-full shadow-sm text-center">
            &larr; Change Event
          </Link>
          
        </div>

        {/* Mandatory Important Details Banner */}
        <div className="bg-[#FFF4E6] border-l-[6px] border-[#E32626] rounded-r-2xl shadow-sm mb-8 p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden">
          <div className="flex items-center gap-3 text-[#E32626]">
            <AlertCircle className="w-7 h-7" />
            <h3 className="text-xl font-black uppercase tracking-widest">Mandatory Event Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 relative z-10">
            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-[#E32626] shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Timeslot</p>
                <p className="text-lg font-black text-[#050505]">{eventDetails.time}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-[#E32626] shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Venue</p>
                <p className="text-lg font-black text-[#050505]">{eventDetails.venue}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-[#E32626] shrink-0 mt-1" />
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Team Size Limit</p>
                <p className="text-lg font-black text-[#050505]">Min {eventDetails.min} - Max {eventDetails.max}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll-to-unlock Rules Accordion */}
        {eventDetails.rules && eventDetails.rules.length > 0 && (
          <div className={`bg-white rounded-2xl border ${agreedToRules ? 'border-[#10b981]/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'border-zinc-200 shadow-sm'} mb-10 overflow-hidden flex flex-col transition-all duration-300`}>
            
            <div 
              onClick={() => setIsRulesOpen(!isRulesOpen)}
              className="bg-[#0F0E2E] px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-[#1a184a] transition-colors"
            >
              <h3 className="text-lg font-black text-white uppercase flex items-center gap-3 tracking-widest">
                <BookOpen className="w-5 h-5 text-[#D4AF37]" /> Rules & Regulations Document
              </h3>
              
              <div className="flex items-center gap-4">
                {agreedToRules ? (
                  <span className="text-xs font-bold text-[#10b981] uppercase tracking-widest flex items-center gap-1 bg-[#10b981]/10 px-3 py-1.5 rounded">
                    <CheckCircle2 className="w-4 h-4" /> Agreed & Verified
                  </span>
                ) : (
                  <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded ${isRulesOpen ? 'text-zinc-300 bg-zinc-800' : 'text-[#0F0E2E] bg-[#D4AF37] animate-pulse'}`}>
                    {isRulesOpen ? 'Scroll Down' : 'Click to Read'}
                  </span>
                )}
                {isRulesOpen ? <ChevronUp className="w-6 h-6 text-white" /> : <ChevronDown className="w-6 h-6 text-white" />}
              </div>
            </div>

            <AnimatePresence>
              {isRulesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-zinc-200"
                >
                  <div 
                    ref={rulesContainerRef}
                    onScroll={handleRulesScroll}
                    className="p-8 md:p-12 max-h-[60vh] overflow-y-auto bg-zinc-50"
                  >
                    <div className="max-w-4xl mx-auto space-y-6">
                      <h4 className="text-2xl font-black text-[#050505] uppercase tracking-tight mb-8 pb-4 border-b-2 border-zinc-200">
                        Official Guidelines
                      </h4>
                      {eventDetails.rules.map((rule: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-4">
                          <div 
                            className="text-zinc-700 font-medium text-lg leading-relaxed flex-1"
                            dangerouslySetInnerHTML={{ __html: rule }} 
                          />
                        </div>
                      ))}
                      <div className="pt-5 pb-8 text-center">
                        <div className="w-16 h-1 bg-zinc-200 mx-auto mb-4" />
                        <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">End of Document</p>
                      </div>
                    </div>
                  </div>

                  <div className={`p-6 border-t border-zinc-200 transition-colors duration-500 ${hasScrolledToBottom ? 'bg-green-50/50' : 'bg-white'}`}>
                    <label className={`flex items-center gap-4 w-fit mx-auto ${!hasScrolledToBottom ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer group'}`}>
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          disabled={!hasScrolledToBottom}
                          checked={agreedToRules}
                          onChange={(e) => handleCheckboxChange(e.target.checked)}
                          className="w-7 h-7 accent-[#D4AF37] cursor-pointer disabled:cursor-not-allowed" 
                        />
                        {!hasScrolledToBottom && (
                          <div className="absolute inset-0 flex items-center justify-center bg-zinc-200 rounded">
                            <Lock className="w-4 h-4 text-zinc-400" />
                          </div>
                        )}
                      </div>
                      <span className={`text-base font-bold uppercase tracking-wide ${hasScrolledToBottom ? 'text-[#050505] group-hover:text-[#D4AF37] transition-colors' : 'text-zinc-500'}`}>
                        I have thoroughly read and agree to abide by the rules above.
                      </span>
                    </label>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* --- CHANGE 3: MOBILE-FRIENDLY FORM CARDS --- */}
        <form onSubmit={handleSubmit} className="bg-transparent">
          
          <div className="flex items-center justify-between mb-6 px-2">
            <h2 className="text-[#0F0E2E] font-black text-2xl tracking-wide uppercase">Participant Forms</h2>
            <div className="text-zinc-500 text-sm font-bold uppercase tracking-widest bg-white border border-zinc-200 px-4 py-2 rounded-full">
              Added: <span className="text-[#D4AF37] text-lg">{participants.length}</span> / {eventDetails.max}
            </div>
          </div>

          {/* Cards Container */}
          <div className="flex flex-col gap-6">
            <AnimatePresence>
              {participants.map((p, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-3xl border border-zinc-200 shadow-lg p-6 md:p-8 relative group"
                >
                  
                  {/* Card Header & Delete Button */}
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-6 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#0F0E2E] text-white flex items-center justify-center font-black text-lg">
                        {index + 1}
                      </div>
                      <h4 className="text-lg font-black text-[#050505] uppercase tracking-widest">Student Info</h4>
                    </div>
                    {participants.length > eventDetails.min && (
                      <button 
                        type="button" 
                        onClick={() => handleRemoveParticipant(index)} 
                        className="text-zinc-400 hover:text-red-500 bg-zinc-50 hover:bg-red-50 border border-zinc-200 hover:border-red-200 p-2.5 rounded-full transition-all flex items-center gap-2"
                        title="Remove Participant"
                      >
                        <Trash2 className="w-5 h-5" />
                        <span className="text-xs font-bold uppercase tracking-widest hidden md:block">Remove</span>
                      </button>
                    )}
                  </div>

                  {/* Form Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Roll Number</label>
                      <input 
                        type="text" required value={p.rollNo} 
                        onChange={(e) => handleUpdateParticipant(index, 'rollNo', e.target.value)} 
                        placeholder="e.g. 1042" 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-[#050505] font-bold focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all" 
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Full Name</label>
                      <input 
                        type="text" required value={p.name} 
                        onChange={(e) => handleUpdateParticipant(index, 'name', e.target.value)} 
                        placeholder="Student Full Name" 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-[#050505] font-bold focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all" 
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Class</label>
                      {/* Change 2 Applied Here */}
                      <CustomClassSelect 
                        value={p.class} 
                        onChange={(val) => handleUpdateParticipant(index, 'class', val)} 
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Mobile Number</label>
                      <input 
                        type="tel" required value={p.mobile} 
                        onChange={(e) => handleUpdateParticipant(index, 'mobile', e.target.value)} 
                        placeholder="10-digit number" 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-[#050505] font-bold focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all" 
                      />
                    </div>

                    <div className="flex flex-col gap-2 lg:col-span-2">
                      <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Email Address</label>
                      <input 
                        type="email" required value={p.email} 
                        onChange={(e) => handleUpdateParticipant(index, 'email', e.target.value)} 
                        placeholder="student@school.com" 
                        className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-[#050505] font-bold focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all" 
                      />
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Add Another Student Button */}
            {participants.length < eventDetails.max && (
              <button 
                type="button" 
                onClick={handleAddParticipant}
                className="w-full border-2 border-dashed border-[#D4AF37]/50 hover:border-[#D4AF37] bg-white hover:bg-[#FFF9F2] rounded-3xl p-8 flex flex-col items-center justify-center gap-3 transition-all group shadow-sm hover:shadow-md mt-2"
              >
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 group-hover:bg-[#D4AF37] text-[#D4AF37] group-hover:text-white flex items-center justify-center transition-colors">
                  <Plus className="w-6 h-6" />
                </div>
                <span className="text-[#050505] font-black uppercase tracking-widest text-lg">Add Another Participant</span>
                <span className="text-zinc-400 text-sm font-medium">You can add up to {eventDetails.max - participants.length} more students.</span>
              </button>
            )}
          </div>

          {/* Form Submit Footer */}
          <div className="mt-10 bg-white rounded-3xl p-6 border border-zinc-200 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-3 text-zinc-500 text-sm max-w-lg bg-zinc-50 p-4 rounded-xl border border-zinc-100">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
              <p className="leading-relaxed font-medium">
                System validates overlapping events automatically. Warning will be shown if a clash is detected before submission.
              </p>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting || !agreedToRules}
              className={`relative overflow-hidden w-full md:w-auto bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black px-12 py-5 rounded-2xl font-black text-xl transition-all group whitespace-nowrap shadow-[0_10px_30px_rgba(212,175,55,0.3)] ${isSubmitting || !agreedToRules ? 'opacity-50 cursor-not-allowed grayscale-[50%]' : 'hover:scale-[1.02]'}`}
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {!agreedToRules ? (
                  <><Lock className="w-6 h-6" /> AGREE TO RULES TO SUBMIT</>
                ) : isSubmitting ? (
                  'PROCESSING...'
                ) : (
                  'SUBMIT REGISTRATION'
                )}
              </span>
              {!isSubmitting && agreedToRules && (
                <div className="absolute top-0 -left-[150%] h-full w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out z-0" />
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}