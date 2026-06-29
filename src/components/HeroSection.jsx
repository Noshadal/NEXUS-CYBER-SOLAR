import React, { useState } from 'react';
// Importing the local image asset
import heroBg from '../assets/hero.png';

const HeroSection = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setTilt({ x, y });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <section
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
      className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden flex flex-col justify-between select-none"
    >
      
      {/* 1. VISUAL LAYOUT & BACKGROUND INTEGRATION */}
      <div className="absolute inset-0 w-full h-full z-0">
        <img 
          src={heroBg} 
          alt="Cyber Solar Infrastructure" 
          className="w-full h-full object-cover object-center transform scale-105 animate-subtlePulse"
        />
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="hero-orb absolute left-[10%] top-[18%] h-40 w-40 rounded-full bg-[#FFB800]/20 blur-3xl" />
        <div className="hero-orb absolute bottom-[15%] right-[8%] h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl" />
        {/* Cinematic Dual Gradient Masking Layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0a0a0a]/40 to-[#0a0a0a]/90" />
      </div>

      {/* 2. MAIN STREAM HIGH-TECH TYPOGRAPHY CONTROLLER */}
      <div className="relative z-10 w-full h-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-center lg:justify-end pb-16 lg:pb-24">
        
        {/* Giant Display Header (Stacked neatly to eliminate overlap collision) */}
        <div className="mb-10 lg:mb-16 max-w-4xl pt-20 lg:pt-0 animate-fade-up">
          <h1 className="text-[10vw] lg:text-[7vw] font-black tracking-tighter text-white leading-[0.9] uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
            CAPTURED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600">
              INFINITE.
            </span>
          </h1>
          <div className="w-20 h-[2px] bg-[#FFB800] mt-6" />
        </div>

        {/* 3. FOREFRONT INTERACTIVE CONTENT GRID */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          
          {/* Lower Left Paragraph & Trigger Action */}
          <div className="flex flex-col items-start space-y-6 max-w-[460px] animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <p className="text-xs md:text-sm text-[#8E8E93] font-mono leading-relaxed tracking-wide backdrop-blur-[2px] bg-black/10 p-1">
              We don't just install panels; we terraform your property into an independent power grid. 
              Harness the raw kinetic energy of the sun through custom 3D-mapped structural architecture.
            </p>
            
            {/* Sharp Outlined Action Element */}
            <button className="group relative border border-white text-white font-mono text-xs uppercase tracking-widest px-6 py-3.5 bg-transparent overflow-hidden transition-all duration-300 hover:text-black animate-glow animate-shimmer">
              {/* Slide overlay transition indicator */}
              <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0" />
              <span className="relative z-10 flex items-center gap-2 font-bold">
                [ INITIALIZE SYSTEM SETUP <span className="inline-block transform group-hover:translate-x-1 transition-transform">→</span> ]
              </span>
            </button>
          </div>

          {/* Lower Right Interactive Live Metric Widget */}
          <div className="flex lg:justify-end items-center animate-fade-up" style={{ animationDelay: '0.25s' }}>
            <div
              className="flex items-center gap-3 bg-[#121212]/90 backdrop-blur-md border border-white/10 px-5 py-3 rounded-none shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-transform duration-300"
              style={{ transform: `perspective(900px) rotateY(${tilt.x * 0.2}deg) rotateX(${tilt.y * -0.2}deg)` }}
            >
              {/* Pulsing Amber/Gold Dot */}
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB800] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FFB800]"></span>
              </span>
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.15em] text-gray-300">
                NETWORK ONLINE: 4,800+ SMART HOMES AUTONOMOUS.
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* 4. CENTER BOTTOM ACCENT (Scroll Indicator) */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-1 pointer-events-none z-20 hidden md:flex">
        <span className="text-[9px] font-mono tracking-[0.4em] text-gray-600 uppercase animate-pulse">
          SCROLL
        </span>
        {/* Minimalist Animated Vertical Line */}
        <div className="w-[1px] h-6 bg-gradient-to-b from-white/40 to-transparent relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-scrollLine" />
        </div>
      </div>

    </section>
  );
};

export default HeroSection;