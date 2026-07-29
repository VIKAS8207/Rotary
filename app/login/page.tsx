// src/app/login/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShieldCheck, School, ArrowLeft } from 'lucide-react';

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
      // Redirect to the home page directly to dashboard
      router.push('/dashboard');
    }
  };

  return (
    // Updated background to match the global light theme
    <main className="min-h-screen bg-[#FFF9F2] flex items-center justify-center p-6 relative overflow-hidden pt-24">
      
      {/* Subtle Background Gradients for the light theme */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#0F0E2E]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Expanded, Wider Card Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-5xl bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-zinc-200"
      >
        
        {/* Left Side: Branding & Info (Hidden on very small screens) */}
        <div className="hidden md:flex md:w-5/12 bg-[#0F0E2E] p-10 lg:p-12 relative flex-col justify-between overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3" />
          
          <div className="relative z-10">
            <Link href="/" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-12 text-sm font-bold tracking-widest uppercase">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 backdrop-blur-sm">
              <School className="w-8 h-8 text-[#D4AF37]" />
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tight leading-tight mb-4">
              Coordinator <br />
              <span className="text-[#D4AF37]">Access Portal</span>
            </h2>
            <p className="text-zinc-400 font-medium leading-relaxed">
              Securely manage your school's event registrations, view participant schedules, and download important annexures.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3 bg-black/40 p-4 rounded-xl border border-white/10">
            <ShieldCheck className="w-6 h-6 text-[#10b981]" />
            <p className="text-xs font-bold text-zinc-300 uppercase tracking-widest">
              Secure 256-bit Encryption
            </p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-black text-[#0F0E2E] uppercase tracking-tighter mb-2">
              Welcome Back
            </h1>
            <p className="text-zinc-500 font-medium">Please enter your coordinator credentials to proceed.</p>
          </div>

          {/* Professional Notice Box */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 flex flex-col gap-2">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Important Notice</span>
            <p className="text-sm text-amber-900 leading-relaxed font-medium">
              Only authorized school coordinators have permission to login. If you are experiencing access issues, contact the Administrator (Ms. Prachi Nagpure) at <strong className="font-bold">7389231892</strong>.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-6">
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">School ID / Coordinator ID</label>
              <input 
                type="text" 
                required
                value={schoolId}
                onChange={(e) => setSchoolId(e.target.value)}
                placeholder="e.g. COSMO-001"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-[#050505] font-medium placeholder:text-zinc-400 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Password</label>
                <Link href="#" className="text-xs font-bold text-[#D4AF37] hover:text-[#0F0E2E] transition-colors">Forgot?</Link>
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-[#050505] font-medium placeholder:text-zinc-400 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
              />
            </div>

            <button 
              type="submit"
              className="relative overflow-hidden bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] text-black px-6 py-4 rounded-xl font-black text-lg hover:scale-[1.02] transition-all group mt-2 shadow-lg"
            >
              <span className="relative z-10">ACCESS DASHBOARD</span>
              <div className="absolute top-0 -left-[150%] h-full w-[150%] bg-gradient-to-r from-transparent via-white/60 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out z-0" />
            </button>
            
          </form>

          {/* Mobile Only Back Button */}
          <div className="mt-8 text-center md:hidden">
            <Link href="/" className="text-sm font-bold text-zinc-500 hover:text-[#D4AF37] transition-colors uppercase tracking-widest">
              &larr; Return to Home
            </Link>
          </div>

        </div>

      </motion.div>
    </main>
  );
}