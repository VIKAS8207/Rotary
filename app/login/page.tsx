// src/app/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LoginPage() {
  const [schoolId, setSchoolId] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (schoolId.trim() !== '') {
      // Save the mock user session
      localStorage.setItem('school_user_id', schoolId.toUpperCase());
      // Trigger a global event so the Navbar instantly updates
      window.dispatchEvent(new Event('auth-change'));
      // Redirect to the home page
      router.push('/dashboard');
    }
  };

  return (
    <main className="min-h-screen bg-[#050505] flex items-center justify-center pt-20 px-6 relative overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#BF953F]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0F0E2E]/80 rounded-full blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-lg bg-zinc-900/40 border border-zinc-800/60 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl"
      >
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-widest mb-2">
            School <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728]">Login</span>
          </h1>
          <p className="text-zinc-400 font-medium">Access your coordinator dashboard</p>
        </div>

        {/* Notice Box */}
        <div className="bg-[#eab308]/10 border border-[#eab308]/30 rounded-xl p-5 mb-8">
          <p className="text-sm text-[#eab308] leading-relaxed">
            <strong className="font-bold">Notice:</strong> Only Authorised school coordinators have permission to login and register students. If you are a school coordinator and having problems logging in, please contact the Administrator:
            <br /><br />
            <span className="text-white font-semibold">Ms. Prachi Nagpure: 7389231892</span>
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">School ID / Coordinator ID</label>
            <input 
              type="text" 
              required
              value={schoolId}
              onChange={(e) => setSchoolId(e.target.value)}
              placeholder="e.g. COSMO-001"
              className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#BF953F] transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#BF953F] transition-colors"
            />
          </div>

          <button 
            type="submit"
            className="relative overflow-hidden bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black px-6 py-4 rounded-xl font-black text-lg hover:scale-[1.02] transition-all group mt-4 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
          >
            <span className="relative z-10">LOGIN SECURELY</span>
            <div className="absolute top-0 -left-[150%] h-full w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out z-0" />
          </button>
          
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-sm text-zinc-500 hover:text-white transition-colors">
            &larr; Return to Home
          </Link>
        </div>

      </motion.div>
    </main>
  );
}