// src/app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { School, Mail, User, Filter, ChevronLeft, ChevronRight, Edit, Eye, Trash2, X, Users, MapPin, Clock } from 'lucide-react';

// Import the Event Index
import { EVENT_DB } from '@/data/events';
import { EventIndex } from '@/components/layout/EventIndex';

// Asset Imports
import kpiImage from '@/assets/shine2026.png'; 


// --- MOCK DATA FOR TEAMS/REGISTRATIONS ---
const EVENTS_LIST = [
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

// Mock data structured by Team Registration instead of flat students
const INITIAL_MOCK_REGISTRATIONS = [
  {
    id: 'REG-8492',
    eventName: 'Shine Tank',
    slug: 'shine-tank',
    students: [
      { rollNo: 'STU-101', name: 'Aarav Sharma', class: 'X', mobile: '9876543210', email: 'aarav@school.com' },
      { rollNo: 'STU-102', name: 'Priya Patel', class: 'XI', mobile: '9876543211', email: 'priya@school.com' },
      { rollNo: 'STU-103', name: 'Rohan Verma', class: 'X', mobile: '9876543212', email: 'rohan@school.com' },
    ]
  },
  {
    id: 'REG-8493',
    eventName: 'Debate',
    slug: 'debate',
    students: [
      { rollNo: 'STU-104', name: 'Kavya Singh', class: 'XII', mobile: '9876543213', email: 'kavya@school.com' },
    ]
  },
  {
    id: 'REG-8494',
    eventName: 'Group Dance',
    slug: 'group-dance',
    students: [
      { rollNo: 'STU-105', name: 'Ananya Gupta', class: 'IX', mobile: '9876543214', email: 'ananya@school.com' },
      { rollNo: 'STU-106', name: 'Ishaan Kumar', class: 'IX', mobile: '9876543215', email: 'ishaan@school.com' },
      { rollNo: 'STU-107', name: 'Neha Reddy', class: 'IX', mobile: '9876543216', email: 'neha@school.com' },
      { rollNo: 'STU-108', name: 'Vikram Joshi', class: 'IX', mobile: '9876543217', email: 'vikram@school.com' },
      { rollNo: 'STU-109', name: 'Sara Khan', class: 'IX', mobile: '9876543218', email: 'sara@school.com' },
    ]
  },
  {
    id: 'REG-8495',
    eventName: 'Quiz',
    slug: 'quiz',
    students: [
      { rollNo: 'STU-110', name: 'Rahul Bose', class: 'XI', mobile: '9876543219', email: 'rahul@school.com' },
      { rollNo: 'STU-111', name: 'Pooja Iyer', class: 'XI', mobile: '9876543220', email: 'pooja@school.com' },
    ]
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [authId, setAuthId] = useState<string | null>(null);
  
  // Dashboard State
  const [registrations, setRegistrations] = useState(INITIAL_MOCK_REGISTRATIONS);
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Modal State
  const [viewModalData, setViewModalData] = useState<any | null>(null);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const storedUser = localStorage.getItem('school_user_id');
    if (!storedUser) {
      router.push('/login');
    } else {
      setAuthId(storedUser);
    }
  }, [router]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedFilter]);

  if (!authId) return null;

  // Data Filtering
  const filteredRegistrations = selectedFilter === 'All' 
    ? registrations 
    : registrations.filter(reg => reg.eventName === selectedFilter);

  // Pagination Logic
  const totalPages = Math.ceil(filteredRegistrations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredRegistrations.slice(startIndex, startIndex + itemsPerPage);

  // Calculate event stats dynamically
  const getEventTeamCount = (eventName: string) => {
    return registrations.filter(r => r.eventName === eventName).length;
  };

  const getTotalStudentsCount = () => {
    return registrations.reduce((total, reg) => total + reg.students.length, 0);
  };

  // Actions
  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to terminate this registration?")) {
      setRegistrations(registrations.filter(r => r.id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF9F2] pt-28 pb-0 flex flex-col font-sans">
      
      {/* FULL WIDTH CONTAINER FOR STATS & TABLE */}
      <div className="w-full px-4 lg:px-12 xl:px-16 mx-auto flex flex-col gap-10 flex-grow">
        
        {/* --- HEADER SECTION --- */}
        <div className="bg-[#0F0E2E] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl border border-zinc-800">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center border border-white/20 shrink-0">
              <School className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <div>
              <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">Registered Institution</p>
              <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
                St. Xavier's High School
                <span className="text-sm font-medium text-zinc-500 ml-3 bg-zinc-800 px-3 py-1 rounded-full border border-zinc-700 hidden sm:inline-block">ID: {authId}</span>
              </h1>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end bg-black/30 p-4 rounded-xl border border-white/5 w-full md:w-auto shrink-0">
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
          <div className="relative z-20 p-8">
            <h2 className="text-zinc-500 font-bold uppercase tracking-widest text-sm mb-2">Total Students Registered</h2>
            <p className="text-6xl font-black text-[#050505] drop-shadow-sm">{getTotalStudentsCount()}</p>
          </div>
          
          <div className="absolute top-0 right-0 h-full w-2/3 md:w-1/2 z-10 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent z-10" />
            <Image 
              src={kpiImage} 
              alt="Students Background" 
              fill 
              className="object-cover object-center" 
            />
          </div>
        </div>

        {/* --- EVENT CARDS GRID WITH LEFT-FADING IMAGE --- */}
        <div>
          <h3 className="text-xl font-black text-[#0F0E2E] uppercase tracking-wide mb-5 flex items-center gap-3">
            Event Registrations Overview
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {EVENTS_LIST.map((event, idx) => {
              const count = getEventTeamCount(event.name);
              
              // Get the specific event details from your database using the slug
              const eventData = EVENT_DB[event.slug]; 

              return (
                <div key={idx} className={`relative overflow-hidden p-5 rounded-xl border transition-all duration-300 ${count > 0 ? 'bg-[#FFFCF8] border-[#D4AF37]/50 shadow-md' : 'bg-white border-zinc-200 hover:border-zinc-300'}`}>
                  
                  {/* Left Content Area */}
                  <div className="relative z-20 w-3/4">
                    <h4 className="text-sm font-bold text-[#050505] mb-3 h-10 line-clamp-2 leading-tight">{event.name}</h4>
                    <span className="text-3xl font-black text-[#D4AF37] leading-none">{count}</span>
                  </div>

                  {/* Right Background Image fading to the left */}
                  <div className="absolute top-0 right-0 h-full w-2/3 z-10 pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FFFCF8] via-[#FFFCF8]/60 to-transparent z-10" />
                    <Image 
                      // Pull the icon directly from EVENT_DB!
                      src={eventData?.icon || kpiImage} 
                      alt={event.name}
                      fill
                      className="object-cover object-right opacity-30 mix-blend-multiply"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
      </div>

      {/* --- CHANGE 2: EVENT INDEX MOVED HERE --- */}
      <div className="w-full my-10">
        <EventIndex />
      </div>

      {/* --- CHANGE 3: DETAILED TABLE FOR REGISTRATIONS --- */}
      <div className="w-full px-4 lg:px-12 xl:px-16 mx-auto flex-grow mb-20">
        <div className="bg-white border border-zinc-200 rounded-none shadow-xl overflow-hidden">
          
          {/* Table Header & Modern Custom Filters */}
          <div className="bg-[#0F0E2E] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h3 className="text-lg font-black text-white uppercase tracking-wide">
              Registered Teams Directory
            </h3>
            
            {/* CHANGE 4: Modern Custom Dropdown (No Border Radius, Yellow Hover) */}
            <div className="relative" tabIndex={0} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setIsFilterOpen(false); }}>
              <div 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center justify-between gap-4 bg-white px-5 py-2.5 min-w-[200px] cursor-pointer border border-transparent hover:border-[#eab308] hover:bg-[#FFF9F2] transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-sm font-bold text-[#050505]">
                    {selectedFilter === 'All' ? 'All Events' : selectedFilter}
                  </span>
                </div>
                <svg className={`w-4 h-4 text-[#D4AF37] transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute z-50 top-full left-0 mt-1 w-full bg-white shadow-2xl border border-zinc-100 max-h-60 overflow-y-auto"
                  >
                    <div 
                      onClick={() => { setSelectedFilter('All'); setIsFilterOpen(false); }}
                      className={`px-5 py-3 text-sm font-bold cursor-pointer transition-colors ${selectedFilter === 'All' ? 'bg-[#FFF9F2] text-[#D4AF37] border-l-4 border-[#D4AF37]' : 'text-zinc-600 hover:bg-[#FFF9F2] hover:text-[#050505] border-l-4 border-transparent'}`}
                    >
                      All Events
                    </div>
                    {EVENTS_LIST.map(event => (
                      <div
                        key={event.name}
                        onClick={() => { setSelectedFilter(event.name); setIsFilterOpen(false); }}
                        className={`px-5 py-3 text-sm font-bold cursor-pointer transition-colors ${selectedFilter === event.name ? 'bg-[#FFF9F2] text-[#D4AF37] border-l-4 border-[#D4AF37]' : 'text-zinc-600 hover:bg-[#FFF9F2] hover:text-[#050505] border-l-4 border-transparent'}`}
                      >
                        {event.name}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1200px]">
              <thead>
                <tr className="bg-zinc-50 border-b-2 border-zinc-200">
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest w-16 text-center">S.No.</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest w-48">Event Name</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest text-center w-24">Reg. Count</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Student 1</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Student 2</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Student 3</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Student 4</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Student 5</th>
                  <th className="py-4 px-4 text-xs font-bold text-zinc-500 uppercase tracking-widest text-center w-36">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 bg-white">
                {currentData.length > 0 ? (
                  currentData.map((reg, idx) => (
                    <tr key={reg.id} className="hover:bg-[#FFF9F2]/50 transition-colors group">
                      <td className="py-5 px-4 text-center font-bold text-zinc-400">{startIndex + idx + 1}</td>
                      <td className="py-5 px-4 font-black text-[#050505]">{reg.eventName}</td>
                      <td className="py-5 px-4 text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-zinc-100 text-[#D4AF37] font-black text-sm">
                          {reg.students.length}
                        </span>
                      </td>
                      
                      {/* Mapping up to 5 student slots */}
                      {[0, 1, 2, 3, 4].map(slotIndex => {
                        const student = reg.students[slotIndex];
                        return (
                          <td key={slotIndex} className="py-5 px-4 text-sm font-medium">
                            {student ? (
                              <span className="text-zinc-800">{student.name}</span>
                            ) : (
                              <span className="text-zinc-300">-</span>
                            )}
                          </td>
                        );
                      })}

                      {/* Action Buttons */}
                      <td className="py-5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => setViewModalData(reg)}
                            title="View Details" 
                            className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-all"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => router.push(`/register?event=${reg.slug}`)}
                            title="Edit Entry" 
                            className="p-2 text-zinc-400 hover:text-[#D4AF37] hover:bg-[#FFF9F2] rounded-md transition-all"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button 
                            onClick={() => handleDelete(reg.id)}
                            title="Terminate Entry" 
                            className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-all"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={9} className="py-16 text-center text-zinc-400 font-medium">
                      <div className="flex flex-col items-center gap-3">
                        <Users className="w-10 h-10 text-zinc-200" />
                        <p>No registrations found for the selected criteria.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Pagination Controls */}
          <div className="bg-white p-5 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
              Showing {currentData.length > 0 ? startIndex + 1 : 0} to {Math.min(startIndex + itemsPerPage, filteredRegistrations.length)} of {filteredRegistrations.length} Teams
            </div>
            
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center rounded-none border border-zinc-200 text-zinc-500 hover:border-[#D4AF37] hover:bg-[#FFF9F2] hover:text-[#050505] disabled:opacity-50 disabled:pointer-events-none transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 flex items-center justify-center rounded-none text-sm font-bold transition-all border ${
                        currentPage === i + 1 
                        ? 'bg-[#D4AF37] border-[#D4AF37] text-white shadow-sm' 
                        : 'border-transparent text-zinc-500 hover:bg-[#FFF9F2] hover:border-[#D4AF37] hover:text-[#050505]'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 flex items-center justify-center rounded-none border border-zinc-200 text-zinc-500 hover:border-[#D4AF37] hover:bg-[#FFF9F2] hover:text-[#050505] disabled:opacity-50 disabled:pointer-events-none transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* --- VIEW MODAL --- */}
      <AnimatePresence>
        {viewModalData && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#050505]/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#FFF9F2] w-full max-w-4xl max-h-[90vh] rounded-none shadow-2xl flex flex-col overflow-hidden border border-zinc-200"
            >
              {/* Modal Header */}
              <div className="bg-[#0F0E2E] px-8 py-6 flex items-center justify-between shrink-0">
                <div>
                  <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-1 block">Registration ID: {viewModalData.id}</span>
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">
                    {viewModalData.eventName}
                  </h3>
                </div>
                <button 
                  onClick={() => setViewModalData(null)}
                  className="text-zinc-400 hover:text-white transition-colors bg-white/10 hover:bg-white/20 p-2 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Scrollable Content */}
              <div className="p-6 md:p-8 overflow-y-auto flex-1">
                <h4 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4 border-b border-zinc-200 pb-2">Registered Students</h4>
                
                <div className="flex flex-col gap-4">
                  {viewModalData.students.map((student: any, idx: number) => (
                    <div key={idx} className="bg-white p-5 border border-zinc-200 rounded-none shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-zinc-100 text-[#050505] font-black flex items-center justify-center rounded-full shrink-0">
                          {idx + 1}
                        </div>
                        <div>
                          <h5 className="font-black text-lg text-[#050505] leading-tight">{student.name}</h5>
                          <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest">Class {student.class}</span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full md:w-auto mt-2 md:mt-0 pt-4 md:pt-0 border-t border-zinc-100 md:border-none">
                        <div>
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">School ID</p>
                          <p className="text-sm font-semibold text-zinc-800">{student.rollNo}</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Phone</p>
                          <p className="text-sm font-semibold text-zinc-800">{student.mobile}</p>
                        </div>
                        <div className="col-span-2 md:col-span-1">
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Email</p>
                          <p className="text-sm font-semibold text-zinc-800">{student.email}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </main>
  );
}