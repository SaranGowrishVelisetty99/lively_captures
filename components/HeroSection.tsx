'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight } from 'lucide-react';

const Spline = dynamic(
  () => import('@splinetool/react-spline'),
  { ssr: false }
);

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col lg:flex-row lg:items-center overflow-hidden bg-[#d4d4d8]">
      
      {/* ================= SPLINE CONTAINER ================= */}
      {/* Mobile: Top of page | Desktop: Absolute Background */}
      <div 
        className={`
          relative lg:absolute inset-0 z-0 
          w-full h-[50vh] lg:h-full 
          transition-transform duration-1000 ease-out 
          ${isHovered ? 'scale-105' : 'scale-100'}
        `}
      >
        {/* Glow Effects - Hidden on mobile to keep Spline clean */}
        <div className="hidden lg:block absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-rose-300/30 blur-[150px] rounded-full mix-blend-multiply pointer-events-none" />
        <div className="hidden lg:block absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-300/30 blur-[150px] rounded-full mix-blend-multiply pointer-events-none" />
        
        {mounted && (
          <Spline
            scene="https://prod.spline.design/zZGmjo2MvYecUVHX/scene.splinecode"
            style={{ width: '100%', height: '100%' }}
            className="w-full h-full"
          />
        )}
      </div>

      {/* ================= CONTENT LAYER ================= */}
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 flex flex-col items-center lg:grid lg:grid-cols-12 pointer-events-none pb-12 lg:pb-0">
        
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`
            lg:col-span-7 xl:col-span-6
            w-full max-w-[700px] 
            min-h-[450px] md:h-[580px] 

            pointer-events-auto
            cursor-default
            transition-all duration-500 ease-out
            ${isHovered 
              ? 'bg-white/50 backdrop-blur-3xl border-white/80 -translate-y-2 shadow-[0_20px_50px_rgba(0,0,0,0.15)]' 
              : 'bg-white/40 backdrop-blur-2xl border-white/60 translate-y-0 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]'
            }

            border rounded-[3rem]
            flex flex-col justify-center items-center 
            p-8 md:p-14
            /* Margin top for mobile to create space after the Spline scene */
            mt-[-40px] lg:mt-0 
          `}
        >
          <div className="flex flex-col items-start w-full h-full max-w-md md:max-w-xl">
            {/* Reduced mobile spacer since Spline is now above */}
            <div className="h-6 lg:h-24" aria-hidden="true" />
            
            <div className="w-fit inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/70 border border-white/50 shadow-sm mb-10 lg:mb-14">
              <span className="relative flex h-2.5 w-2.5">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75 ${isHovered ? 'scale-150' : ''}`}></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-800">
                Photography & Cinema
              </span>
            </div>
            <div className="h-2 lg:h-6" aria-hidden="true" />

            <div className={`transition-transform duration-500 ${isHovered ? 'translate-x-2' : ''}`}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-zinc-900 tracking-tight leading-[0.9] text-left">
                Lively <br />
                <span className="font-light italic text-zinc-800">
                  Captures
                </span>
              </h1>

              <div className="h-6 lg:h-10" /> 

              <p className={`text-base md:text-lg font-normal leading-relaxed max-w-md text-left transition-colors duration-500 ${isHovered ? 'text-zinc-800' : 'text-zinc-600'}`}>
                We don't just take photos; we frame feelings. From intimate weddings
                to bold commercial projects, we turn fleeting moments into{' '}
                <span className={`transition-colors duration-300 ${isHovered ? 'text-rose-600' : 'text-black'} font-semibold underline decoration-rose-400/40 underline-offset-4`}>
                  timeless art
                </span>.
              </p>
            </div>

            <div className="h-8 lg:h-12" /> 

            <div className="flex flex-col sm:flex-row gap-4 w-full mt-auto">
              <button className="group flex-1 px-8 md:px-12 py-4 bg-zinc-900 text-white text-lg font-medium rounded-full hover:bg-zinc-800 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-xl flex items-center justify-center gap-3">
                View Portfolio
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button className="flex-1 px-8 md:px-12 py-4 bg-white/50 border border-white/80 text-zinc-900 text-lg font-medium rounded-full hover:bg-white hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-lg">
                Book Session
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Overlay - Only visible when stacked on mobile to blend into next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#d4d4d8] to-transparent z-[5] pointer-events-none lg:block" />
    </section>
  );
}