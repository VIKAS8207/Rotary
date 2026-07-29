// src/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Users, School, Mail, User, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

// Import the Event Index to render at the bottom of the dashboard
import { EventIndex } from '@/components/layout/EventIndex';

// Asset Imports (Make sure to add a relevant image to your assets folder)
import kpiImage from '@/assets/shine2026.png'; // Update to the image you want in the KPI card

// --- MOCK DATA FOR DEMO PURPOSES ---
const EVENTS_LIST = [
  'Shine Tank', 'Debate', 'Group Discussion', 'Open Your Mind', 
  'Mathematical Aptitude', 'Quiz', "Rubik's Cube", 'Chess', 
  'Group Dance', 'Rock The Band', 'Drawing', 'Secret Super Star'
];

// Expanded mock data to properly show pagination
const MOCK_STUDENTS = [
  { id: '1042', name: 'Aarav Sharma', class: 'X', event: 'Shine Tank' },
  { id: '1043', name: 'Priya Patel', class: 'XI', event: 'Debate' },
  { id: '1044', name: 'Rohan Verma', class: 'XII', event: 'Group Dance' },
  { id: '1045', name: 'Kavya Singh', class: 'IX', event: 'Shine Tank' },
  { id: '1046', name: 'Ananya Gupta', class: 'X', event: 'Quiz' },
  { id: '1047', name: 'Ishaan Kumar', class: 'VIII', event: "Rubik's Cube" },
  { id: '1048', name: 'Neha Reddy', class: 'XII', event: 'Rock The Band' },
  { id: '1049', name: 'Vikram Joshi', class: 'XI', event: 'Debate' },
  { id: '1050', name: 'Sara Khan', class: 'IX', event: 'Chess' },
  { id: '1051', name: 'Rahul Bose', class: 'X', event: 'Drawing' },
  { id: '1052', name: 'Pooja Iyer', class: 'XII', event: 'Group Dance' },
  { id: '1053', name: 'Amit Jain', class: 'VIII', event: 'Mathematical Aptitude' },
];

export default function DashboardPage() {
  const router = useRouter();
  const [authId, setAuthId] = useState<string | null>(null);
  
  // Dashboard State
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Set how many rows you want per page

  useEffect(() => {
    // Check Authentication
    const storedUser = localStorage.getItem('school_user_id');
    if (!storedUser) {
      router.push('/login');
    } else {
      setAuthId(storedUser);
    }
  }, [router]);

  // Reset to page 1 whenever the filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedFilter]);

  if (!authId) return null; // Prevent flash of content

  // Data Filtering
  const filteredStudents = selectedFilter === 'All' 
    ? MOCK_STUDENTS 
    : MOCK_STUDENTS.filter(student => student.event === selectedFilter);

  // Pagination Logic
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredStudents.slice(startIndex, startIndex + itemsPerPage);

  // Calculate event stats dynamically from mock data
  const getEventCount = (eventName: string) => {
    return MOCK_STUDENTS.filter(s => s.event === eventName).length;
  };

  return (
    <main className="min-h-screen bg-[#FFF9F2] pt-28 pb-0">
      
      {/* FULL WIDTH CONTAINER */}
      <div className="w-full px-6 lg:px-12 xl:px-16 mx-auto flex flex-col gap-10">
        
        {/* --- HEADER SECTION --- */}
        <div className="bg-[#0F0E2E] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl border border-zinc-800">
          
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
              <School className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">Registered Institution</p>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                St. Xavier's High School
                <span className="text-sm font-medium text-zinc-500 ml-3 bg-zinc-800 px-3 py-1 rounded-full border border-zinc-700">ID: {authId}</span>
              </h1>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end bg-black/30 p-4 rounded-xl border border-white/5 w-full md:w-auto">
            <div className="flex items-center gap-2 mb-1">
              <User className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-white font-bold text-sm tracking-wide">Prachi Nagpure</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-400">
              <Mail className="w-4 h-4" />
              <span className="text-xs font-medium tracking-wide">coordinator@stxaviers.edu</span>
            </div>
          </div>

        </div>

        {/* --- KPI / TOTAL STATS WITH GRADIENT IMAGE --- */}
        <div className="bg-white rounded-2xl p-0 border border-zinc-200 shadow-sm flex items-center justify-between overflow-hidden relative min-h-[160px]">
          {/* Content side */}
          <div className="relative z-20 p-8">
            <h2 className="text-zinc-500 font-bold uppercase tracking-widest text-sm mb-2">Total Registered Students</h2>
            <p className="text-6xl font-black text-[#050505] drop-shadow-sm">{MOCK_STUDENTS.length}</p>
          </div>
          
          {/* Image Side with Gradient Fade */}
          <div className="absolute top-0 right-0 h-full w-2/3 md:w-1/2 z-10">
            {/* The gradient: white on left fading to transparent on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent z-10" />
            <Image 
              src={kpiImage} 
              alt="Students Background" 
              fill 
              className="object-cover object-center" 
            />
          </div>
        </div>

        {/* --- EVENT CARDS GRID --- */}
        <div>
          <h3 className="text-xl font-black text-[#0F0E2E] uppercase tracking-wide mb-5 flex items-center gap-3">
            Event Registrations Overview
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {EVENTS_LIST.map((event, idx) => {
              const count = getEventCount(event);
              return (
                <div key={idx} className={`p-5 rounded-xl border transition-all duration-300 ${count > 0 ? 'bg-[#FFFCF8] border-[#D4AF37]/40 shadow-sm' : 'bg-white border-zinc-200 hover:border-zinc-300'}`}>
                  <h4 className="text-sm font-bold text-[#050505] mb-4 h-10 line-clamp-2">{event}</h4>
                  <div className="flex items-end justify-between">
                    <span className="text-3xl font-black text-[#D4AF37] leading-none">{count}</span>
                    <span className="text-xs font-bold text-zinc-400 uppercase">Students</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* --- DETAILED STUDENT TABLE --- */}
        <div className="bg-white border border-zinc-200 rounded-2xl shadow-sm overflow-hidden mb-12">
          
          {/* Table Header & Modern Filters */}
          <div className="bg-zinc-50 p-6 border-b border-zinc-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-lg font-black text-[#0F0E2E] uppercase tracking-wide">
              Registered Participants Directory
            </h3>
            
            {/* Modern Borderless Dropdown */}
            <div className="relative flex items-center gap-3 bg-white rounded-full px-5 py-2.5 shadow-[0_0_15px_rgba(212,175,55,0.2)] border border-[#D4AF37]/30 transition-all group hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <Filter className="w-4 h-4 text-[#D4AF37]" />
              <select 
                value={selectedFilter} 
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="bg-transparent text-sm font-bold text-[#050505] focus:outline-none cursor-pointer w-full sm:w-48 appearance-none"
              >
                <option value="All">All Events</option>
                {EVENTS_LIST.map(event => (
                  <option key={event} value={event}>{event}</option>
                ))}
              </select>
              {/* Custom Dropdown Arrow */}
              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                <svg className="w-4 h-4 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-white border-b-2 border-zinc-100">
                  <th className="py-4 px-6 text-xs font-bold text-zinc-400 uppercase tracking-widest w-24">Roll No.</th>
                  <th className="py-4 px-6 text-xs font-bold text-zinc-400 uppercase tracking-widest">Participant Name</th>
                  <th className="py-4 px-6 text-xs font-bold text-zinc-400 uppercase tracking-widest w-32">Class</th>
                  <th className="py-4 px-6 text-xs font-bold text-zinc-400 uppercase tracking-widest">Assigned Event</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {currentData.length > 0 ? (
                  currentData.map((student, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50 transition-colors group">
                      <td className="py-4 px-6 font-bold text-zinc-500">{student.id}</td>
                      <td className="py-4 px-6 font-black text-[#050505]">{student.name}</td>
                      <td className="py-4 px-6 font-bold text-zinc-600">{student.class}</td>
                      <td className="py-4 px-6">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#FFF9F2] text-[#D4AF37] border border-[#D4AF37]/20 text-xs font-bold uppercase tracking-wider">
                          {student.event}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-zinc-400 font-medium">
                      No students found for this event.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Controls */}
          <div className="bg-zinc-50 p-4 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
              Showing {currentData.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + itemsPerPage, filteredStudents.length)} of {filteredStudents.length} Entries
            </div>
            
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 hover:bg-white hover:text-[#050505] disabled:opacity-50 disabled:hover:bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                        currentPage === i + 1 
                        ? 'bg-[#D4AF37] text-white shadow-md' 
                        : 'text-zinc-500 hover:bg-white hover:text-[#050505]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 hover:bg-white hover:text-[#050505] disabled:opacity-50 disabled:hover:bg-transparent"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* --- EVENT INDEX PAGE COMPONENT --- */}
      <div className="w-full border-t-[6px] border-[#0F0E2E]">
        <EventIndex />
      </div>

    </main>
  );
}