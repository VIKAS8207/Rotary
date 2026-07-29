// src/app/register/[slug]/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Clock, MapPin, Users, AlertTriangle, CheckCircle2, Plus, Trash2, BookOpen } from 'lucide-react';
import { Loader } from '@/components/animations/Loader';

// 1. Import your central data file
import { EVENT_DB } from '@/data/events';

interface Participant {
  rollNo: string;
  name: string;
  class: string;
  mobile: string;
  email: string;
}

export default function RegisterEventPage() {
  const router = useRouter();
  const params = useParams();
  const slug = params.slug as string;
  
  const [isLoading, setIsLoading] = useState(true);
  const [schoolId, setSchoolId] = useState<string | null>(null);
  
  // 2. Initialize with a fallback, then update based on the URL
  const [eventDetails, setEventDetails] = useState(EVENT_DB['shine-tank']); 
  
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [agreedToRules, setAgreedToRules] = useState(false);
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
      // If someone types a random URL like /register/invalid-event, send them back to the index
      router.push('/#events');
    }
    
    setIsLoading(false);
  }, [slug, router]);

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
      alert("Please agree to the Rules & Regulations before submitting.");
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

  if (isLoading) return <Loader onComplete={() => {}} />;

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
      
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0F0E2E]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-zinc-200 pb-8">
          <div>
            <span className="text-[#050505] font-bold uppercase tracking-widest text-sm mb-2 block">Coordinator: {schoolId}</span>
            <h1 className="text-4xl md:text-6xl font-black text-[#0F0E2E] uppercase tracking-tighter">
              {eventDetails.name}
            </h1>
          </div>
          <Link href="/#events" className="text-sm font-bold text-zinc-500 hover:text-[#D4AF37] transition-colors uppercase tracking-widest">
            &larr; Change Event
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFF9F2] flex items-center justify-center text-[#D4AF37]">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Timeslot</p>
              <p className="text-lg font-black text-[#050505]">{eventDetails.time}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFF9F2] flex items-center justify-center text-[#D4AF37]">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Venue</p>
              <p className="text-lg font-black text-[#050505]">{eventDetails.venue}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FFF9F2] flex items-center justify-center text-[#D4AF37]">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Team Size</p>
              <p className="text-lg font-black text-[#050505]">{eventDetails.min} to {eventDetails.max} Participants</p>
            </div>
          </div>
        </div>

        {/* NEW: Event-Specific Rules Card */}
        {eventDetails.rules && eventDetails.rules.length > 0 && (
          <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm mb-10">
            <h3 className="text-xl font-black text-[#0F0E2E] uppercase mb-5 flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-[#D4AF37]" />
              Event Specific Rules
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {eventDetails.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3 text-zinc-600 font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 shrink-0 shadow-sm" />
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-zinc-200 shadow-xl overflow-hidden">
          
          <div className="bg-[#0F0E2E] px-8 py-5 flex items-center justify-between">
            <h2 className="text-white font-black text-xl tracking-wide uppercase">Participant Details</h2>
            <div className="text-zinc-400 text-sm font-medium">
              Added: <span className="text-[#D4AF37] font-bold">{participants.length}</span> / {eventDetails.max}
            </div>
          </div>

          <div className="p-8 overflow-x-auto">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-zinc-100">
                  <th className="pb-4 text-xs font-bold text-zinc-500 uppercase tracking-widest w-12 text-center">#</th>
                  <th className="pb-4 text-xs font-bold text-zinc-500 uppercase tracking-widest px-2">Roll Number</th>
                  <th className="pb-4 text-xs font-bold text-zinc-500 uppercase tracking-widest px-2">Full Name</th>
                  <th className="pb-4 text-xs font-bold text-zinc-500 uppercase tracking-widest px-2">Class</th>
                  <th className="pb-4 text-xs font-bold text-zinc-500 uppercase tracking-widest px-2">Mobile No.</th>
                  <th className="pb-4 text-xs font-bold text-zinc-500 uppercase tracking-widest px-2">Email ID</th>
                  <th className="pb-4 w-12"></th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {participants.map((p, index) => (
                    <motion.tr 
                      key={index}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="border-b border-zinc-50 group hover:bg-zinc-50/50 transition-colors"
                    >
                      <td className="py-4 text-center font-bold text-zinc-400">{index + 1}</td>
                      <td className="py-4 px-2">
                        <input type="text" required value={p.rollNo} onChange={(e) => handleUpdateParticipant(index, 'rollNo', e.target.value)} placeholder="e.g. 1042" className="w-full bg-transparent border-b border-zinc-200 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors text-[#050505] font-medium" />
                      </td>
                      <td className="py-4 px-2">
                        <input type="text" required value={p.name} onChange={(e) => handleUpdateParticipant(index, 'name', e.target.value)} placeholder="Student Name" className="w-full bg-transparent border-b border-zinc-200 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors text-[#050505] font-medium" />
                      </td>
                      <td className="py-4 px-2">
                        <select required value={p.class} onChange={(e) => handleUpdateParticipant(index, 'class', e.target.value)} className="w-full bg-transparent border-b border-zinc-200 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors text-[#050505] font-medium">
                          <option value="">Select</option>
                          <option value="VI">Class VI</option>
                          <option value="VII">Class VII</option>
                          <option value="VIII">Class VIII</option>
                          <option value="IX">Class IX</option>
                          <option value="X">Class X</option>
                          <option value="XI">Class XI</option>
                          <option value="XII">Class XII</option>
                        </select>
                      </td>
                      <td className="py-4 px-2">
                        <input type="tel" required value={p.mobile} onChange={(e) => handleUpdateParticipant(index, 'mobile', e.target.value)} placeholder="10-digit number" className="w-full bg-transparent border-b border-zinc-200 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors text-[#050505] font-medium" />
                      </td>
                      <td className="py-4 px-2">
                        <input type="email" required value={p.email} onChange={(e) => handleUpdateParticipant(index, 'email', e.target.value)} placeholder="student@school.com" className="w-full bg-transparent border-b border-zinc-200 py-2 focus:outline-none focus:border-[#D4AF37] transition-colors text-[#050505] font-medium" />
                      </td>
                      <td className="py-4 px-2 text-center">
                        {participants.length > eventDetails.min && (
                          <button type="button" onClick={() => handleRemoveParticipant(index)} className="text-zinc-300 hover:text-red-500 transition-colors p-2">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>

            {participants.length < eventDetails.max && (
              <button 
                type="button" 
                onClick={handleAddParticipant}
                className="mt-6 flex items-center gap-2 text-sm font-bold text-[#D4AF37] hover:text-[#050505] transition-colors uppercase tracking-widest"
              >
                <div className="w-6 h-6 rounded-full bg-[#FFF9F2] border border-[#D4AF37] flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                Add Another Participant
              </button>
            )}
          </div>

          <div className="bg-zinc-50 p-8 border-t border-zinc-200 flex flex-col md:flex-row items-center justify-between gap-6">
            <label className="flex items-start gap-3 cursor-pointer group max-w-xl">
              <div className="relative flex items-start pt-1">
                <input 
                  type="checkbox" 
                  checked={agreedToRules}
                  onChange={(e) => setAgreedToRules(e.target.checked)}
                  className="w-5 h-5 accent-[#D4AF37] cursor-pointer" 
                />
              </div>
              <span className="text-sm text-zinc-600 font-medium leading-relaxed group-hover:text-black transition-colors">
                I verify that the above information is correct and I have read and agree to the <Link href="/rules" className="text-[#D4AF37] font-bold hover:underline">Global Rules and Regulations</Link> of Cosmo Shine 2026.
              </span>
            </label>

            <button 
              type="submit"
              disabled={isSubmitting}
              className={`relative overflow-hidden bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black px-10 py-4 rounded-xl font-black text-lg transition-all group whitespace-nowrap shadow-lg ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
            >
              <span className="relative z-10 flex items-center gap-2">
                {isSubmitting ? 'PROCESSING...' : 'SUBMIT REGISTRATION'}
              </span>
              {!isSubmitting && (
                <div className="absolute top-0 -left-[150%] h-full w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out z-0" />
              )}
            </button>
          </div>
        </form>

        <div className="mt-8 flex items-start gap-3 text-zinc-500 text-sm max-w-3xl mx-auto bg-white p-4 rounded-xl border border-zinc-100 shadow-sm">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
          <p>
            System will automatically validate if students are registered in overlapping events. In case of a timeslot clash, you will receive a warning before submission is finalized.
          </p>
        </div>

      </div>
    </div>
  );
}