// src/components/layout/Footer.tsx
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full flex flex-col z-30 relative mt-auto">
      
      {/* EXPANDED MODERN FOOTER (Dark Background) */}
      <div className="bg-[#050505] w-full pt-20 pb-10 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto">
          
          {/* Top Grid Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Brand/About */}
            <div className="flex flex-col">
              <h3 className="text-[#D4AF37] text-2xl font-black uppercase tracking-widest mb-6">Cosmo Shine</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Chhattisgarh's biggest inter-school competition, aimed at sparking the hidden talents of students across the state.
              </p>
              {/* Social Icons (Inline SVGs) */}
              <div className="flex items-center gap-4">
                {/* Facebook */}
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-[#D4AF37] hover:bg-zinc-800 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
                {/* Instagram */}
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-[#D4AF37] hover:bg-zinc-800 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
                {/* Twitter */}
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-[#D4AF37] hover:bg-zinc-800 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
                  </svg>
                </a>
                {/* LinkedIn */}
                <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-[#D4AF37] hover:bg-zinc-800 transition-all">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col">
              <h4 className="text-white text-lg font-bold uppercase tracking-wider mb-6">Quick Links</h4>
              <ul className="flex flex-col space-y-3 text-sm font-medium text-zinc-400">
                <li><Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link></li>
                <li><Link href="/rules" className="hover:text-[#D4AF37] transition-colors">Rules & Regulations</Link></li>
                <li><Link href="/timetable" className="hover:text-[#D4AF37] transition-colors">Time Table</Link></li>
                <li><Link href="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
                <li><Link href="/login" className="hover:text-[#D4AF37] transition-colors">Coordinator Login</Link></li>
              </ul>
            </div>

            {/* Events */}
            <div className="flex flex-col">
              <h4 className="text-white text-lg font-bold uppercase tracking-wider mb-6">Popular Events</h4>
              <ul className="flex flex-col space-y-3 text-sm font-medium text-zinc-400">
                <li><Link href="/register/shine-tank" className="hover:text-[#D4AF37] transition-colors">Shine Tank</Link></li>
                <li><Link href="/register/debate" className="hover:text-[#D4AF37] transition-colors">Debate</Link></li>
                <li><Link href="/register/group-dance" className="hover:text-[#D4AF37] transition-colors">Group Dance</Link></li>
                <li><Link href="/register/quiz" className="hover:text-[#D4AF37] transition-colors">Quiz</Link></li>
                <li><Link href="/register/rock-the-band" className="hover:text-[#D4AF37] transition-colors">Rock The Band</Link></li>
              </ul>
            </div>

            {/* Support / Contact */}
            <div className="flex flex-col">
              <h4 className="text-white text-lg font-bold uppercase tracking-wider mb-6">Support</h4>
              <ul className="flex flex-col space-y-4 text-sm font-medium text-zinc-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span>MAIC College, Samta Colony, Raipur, Chhattisgarh</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <span>+91 73892 31892 (Admin)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D4AF37] shrink-0" />
                  <a href="mailto:support@rotarycosmo.org" className="hover:text-white transition-colors">support@rotarycosmo.org</a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright & Legal */}
          <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-zinc-600 text-sm font-medium">
              &copy; {new Date().getFullYear()} Rotary Club of Raipur Cosmopolitan. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm font-bold tracking-widest text-zinc-600 uppercase">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            </div>
          </div>
          
        </div>
      </div>

    </footer>
  );
};