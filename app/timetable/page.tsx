// src/app/timetable/page.tsx
'use client';

import { Clock, MapPin } from 'lucide-react';

const SCHEDULE = [
  { time: '08:00 AM - 09:00 AM', event: 'Inauguration & Welcome', venue: 'Main Auditorium' },
  { time: '09:00 AM - 11:00 AM', event: 'Shine Tank & Drawing', venue: 'Auditorium & Art Studio' },
  { time: '10:00 AM - 12:00 PM', event: 'Debate & Rubik\'s Cube', venue: 'Seminar Halls A & B' },
  { time: '11:00 AM - 01:00 PM', event: 'Group Discussion', venue: 'Conference Room 1' },
  { time: '01:00 PM - 02:00 PM', event: 'Lunch Break', venue: 'Cafeteria & Grounds' },
  { time: '02:00 PM - 04:00 PM', event: 'Quiz & Secret Super Star', venue: 'Main Auditorium' },
  { time: '04:00 PM - 06:00 PM', event: 'Group Dance & Rock The Band', venue: 'Open Air Theatre' },
  { time: '06:30 PM Onwards', event: 'Valedictory & Prize Distribution', venue: 'Main Auditorium' },
];

export default function TimeTablePage() {
  return (
    <main className="min-h-screen bg-[#FFF9F2] pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-[#050505] uppercase tracking-tighter mb-4">
            Event <span className="text-[#D4AF37]">Schedule</span>
          </h1>
          <p className="text-zinc-600 text-lg font-medium max-w-2xl mx-auto">
            Plan your day accordingly. Ensure participants report to their respective venues at least 30 minutes prior to the scheduled start time.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-zinc-200 shadow-xl overflow-hidden">
          <div className="bg-[#0F0E2E] px-8 py-6">
            <h2 className="text-white font-black text-xl tracking-wide uppercase">Sunday, 6th Sep 2026</h2>
          </div>
          
          <div className="p-2 md:p-8">
            <div className="flex flex-col">
              {SCHEDULE.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 p-6 border-b border-zinc-100 hover:bg-zinc-50 transition-colors group"
                >
                  <div className="flex items-center gap-3 w-full md:w-64 shrink-0 text-[#D4AF37]">
                    <Clock className="w-5 h-5" />
                    <span className="font-bold text-[#050505]">{item.time}</span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-black text-[#0F0E2E] uppercase group-hover:text-[#D4AF37] transition-colors">
                      {item.event}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-zinc-500 font-medium">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="text-sm uppercase tracking-wider">{item.venue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}