import React from 'react';
// FIX: Image ko string path ke bajaye top par import karna lazmi hai
import cyberBg from '../assets/cyber.png';

const CinematicParallax = () => {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden flex items-center justify-center select-none">
      
      {/* 1. SCROLL MECHANIC & PARALLAX BACKGROUND */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed z-0"
        style={{ 
          // FIX: Ab imported variable ko yahan use karein
          backgroundImage: `url(${cyberBg})`,
          backgroundColor: '#0a0a0a' 
        }}
      >
        {/* Deep Dark Tint Overlay for Absolute Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-black/10 mix-blend-color-burn" />
      </div>

      {/* 2. CONTENT & TYPOGRAPHY LAYOUT (Lots of Negative Space) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col items-start space-y-8">
        
        {/* Grid or Constrained Container for Minimalist Framing */}
        <div className="max-w-[850px] space-y-6">
          
          {/* Monospace Tag */}
          <div className="flex items-center gap-2 animate-pulse">
            <span className="text-xs font-mono font-bold text-[#FFB800] tracking-[0.4em] uppercase">
              [ PROPULSION CORE ]
            </span>
            <span className="w-1.5 h-1.5 bg-[#FFB800] rounded-full"></span>
          </div>

          {/* Main Display Header */}
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black font-sans tracking-[0.05em] text-white leading-none">
            AUTONOMOUS ENERGY <br className="hidden md:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600">
              ARCHITECTURE.
            </span>
          </h2>

          {/* Decorative Technical Separator Line */}
          <div className="w-24 h-[1px] bg-gradient-to-r from-[#FFB800] to-transparent my-4" />

          {/* Feature Narrative Text */}
          <p className="text-sm md:text-base text-[#8E8E93] font-mono leading-[1.8] max-w-[620px] tracking-wide">
            We have eliminated the middleman. Our structural solar grids operate on an independent 
            cryptographic mesh network, ensuring your estate is continuously energized, shielded, and 
            completely decoupled from global infrastructure failure points. <br className="mb-2 block"/>
            <span className="text-white font-bold tracking-widest text-xs uppercase bg-white/5 px-2 py-0.5 border border-white/10">
              Zero lag. Absolute power.
            </span>
          </p>

        </div>

      </div>

      {/* Subtle UI Border Detailing to Separate Sections Cleanly */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default CinematicParallax;