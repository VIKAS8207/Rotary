// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Import our layout components
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop"; // <-- 1. Import the new component

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shine Studio",
  description: "Advanced Frontend Architecture",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
        className={`${geistSans.variable} ${geistMono.variable} flex flex-col min-h-screen antialiased bg-[#FAE8DF] text-white pt-20`}
      >
        {/* 2. Place it here. It will invisibly watch the route and scroll to top */}
        <ScrollToTop /> 
        
        {/* The Navbar mounts once and persists across all route changes */}
        <Navbar />
        
        {/* Page content renders here */}
        {/* flex-1 ensures this container grows to push the footer to the bottom */}
        <main className="flex-1 flex flex-col w-full">
          {children}
        </main>
        
        {/* The Footer mounts once and acts as the global base */}
        <Footer />
        
      </body>
    </html>
  );
}