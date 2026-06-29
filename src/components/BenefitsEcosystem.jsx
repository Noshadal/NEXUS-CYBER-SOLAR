import React, { useEffect, useRef } from 'react';

const BenefitsEcosystem = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    if (!elements?.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-[#0a0a0a] text-white py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-white/5 overflow-hidden select-none">
      <div className="absolute -top-16 left-10 h-40 w-40 rounded-full bg-[#FFB800]/10 blur-3xl animate-float-slow" />
      <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl animate-float-slow" />
      
      {/* 1. SECTION HEADER */}
      <div className="relative z-10 flex flex-col items-start mb-16 space-y-3 reveal-on-scroll">
        {/* Small Accent Tag */}
        <span className="text-xs md:text-sm font-mono font-bold text-[#FFB800] tracking-[0.3em] uppercase">
          [ PROTOCOLS ]
        </span>
        {/* Main Section Title */}
        <h2 className="text-4xl md:text-6xl font-black font-sans tracking-tight bg-gradient-to-r from-white via-white to-gray-500 bg-clip-text text-transparent">
          Inside the Solar Revolution
        </h2>
      </div>

      {/* 2. GRID LAYOUT STRUCTURE (3-CARD GRID) */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* ==================== CARD 1: ASSET APPRECIATION ==================== */}
        <div className="group relative bg-[#121212]/40 border border-white/10 p-8 flex flex-col justify-between min-h-[420px] transition-all duration-500 hover:border-[#FFB800]/40 hover:shadow-[0_0_30px_rgba(255,184,0,0.05)] hover:-translate-y-1 reveal-on-scroll" style={{ transitionDelay: '0ms' }}>
          {/* Subtle Graphic Hint: Exponential Glow Vector Curve */}
          <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 300 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 180C50 170 100 130 150 90C200 50 250 20 300 10" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
              <path d="M0 180C50 170 100 130 150 90C200 50 250 20 300 10" stroke="#FFB800" strokeWidth="2" className="animate-pulse" />
            </svg>
          </div>

          <div className="relative z-10 space-y-6">
            {/* Accent Badge at Top */}
            <div className="inline-block bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono tracking-widest text-[#FFB800]">
              ROI +4.1%
            </div>
            {/* Card Headline */}
            <h3 className="text-xl font-bold tracking-wide font-sans text-white group-hover:text-[#FFB800] transition-colors duration-300">
              Equity over Expense
            </h3>
            {/* Core Description */}
            <p className="text-sm text-[#8E8E93] font-mono leading-relaxed">
              Solar isn't a bill; it's an architectural upgrade. Industry analytics show that integrated smart-solar architectures instantly appreciate residential property equity by up to 4.1% in premium global markets, converting local roofs into high-yielding assets.
            </p>
          </div>
          {/* Bottom Tech Corner Accent */}
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-white/20 group-hover:bg-[#FFB800] transition-colors duration-300" />
        </div>

        {/* ==================== CARD 2: SUSTAINABLE AUTONOMY ==================== */}
        <div className="group relative bg-[#121212]/40 border border-white/10 p-8 flex flex-col justify-between min-h-[420px] transition-all duration-500 hover:border-[#10B981]/40 hover:shadow-[0_0_30px_rgba(16,185,129,0.05)] hover:-translate-y-1 reveal-on-scroll" style={{ transitionDelay: '120ms' }}>
          {/* Subtle Graphic Hint: Minimalist Crosshair Node */}
          <div className="absolute inset-0 z-0 flex items-center justify-center opacity-5 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none">
            <div className="w-32 h-32 border border-dashed border-white rounded-full flex items-center justify-center animate-spin [animation-duration:20s]">
              <div className="w-16 h-16 border border-white rounded-full" />
            </div>
            <div className="absolute w-40 h-[1px] bg-white" />
            <div className="absolute h-40 w-[1px] bg-white" />
          </div>

          <div className="relative z-10 space-y-6">
            {/* Accent Badge at Top */}
            <div className="inline-block bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono tracking-widest text-[#10B981]">
              CO2 -100%
            </div>
            {/* Card Headline */}
            <h3 className="text-xl font-bold tracking-wide font-sans text-white group-hover:text-[#10B981] transition-colors duration-300">
              True Carbon Neutrality
            </h3>
            {/* Core Description */}
            <p className="text-sm text-[#8E8E93] font-mono leading-relaxed">
              Permanently erase your environmental shadow. By redirecting pure, unadulterated starlight directly into your home’s ecosystem, you completely decouple your lifestyle from toxic, fossil-fuel-reliant public industrial loops.
            </p>
          </div>
          {/* Bottom Tech Corner Accent */}
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-white/20 group-hover:bg-[#10B981] transition-colors duration-300" />
        </div>

        {/* ==================== CARD 3: AI ENERGY MANAGEMENT ==================== */}
        <div className="group relative bg-[#121212]/40 border border-white/10 p-8 flex flex-col justify-between min-h-[420px] transition-all duration-500 hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.05)] hover:-translate-y-1 reveal-on-scroll" style={{ transitionDelay: '240ms' }}>
          {/* Subtle Graphic Hint: Live Dashboard Text Metric Snippet */}
          <div className="relative z-10 space-y-6">
            {/* Accent Badge at Top */}
            <div className="inline-block bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono tracking-widest text-blue-400">
              AI OPTIMIZED
            </div>
            {/* Card Headline */}
            <h3 className="text-xl font-bold tracking-wide font-sans text-white group-hover:text-blue-400 transition-colors duration-300">
              Next-Gen Neural Core
            </h3>
            {/* Core Description */}
            <p className="text-sm text-[#8E8E93] font-mono leading-relaxed">
              Don't just generate power—orchestrate it. Embedded with predictive machine learning, our smart core scans global weather patterns 48 hours in advance, automatically deciding when to hoard power in your cyber-batteries and when to trade it back to the grid for maximum passive credit.
            </p>
          </div>

          {/* Minimal Dashboard Widget Bottom Element */}
          <div className="relative z-10 w-full bg-white/5 border border-white/5 p-2 rounded font-mono text-[10px] text-gray-400 flex justify-between items-center mt-4">
            <span>Total Usage: <span className="text-white">4.2kwh</span></span>
            <span className="text-gray-600">|</span>
            <span>Solar Input: <span className="text-blue-400 animate-pulse">3.1kw</span></span>
          </div>
          {/* Bottom Tech Corner Accent */}
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-white/20 group-hover:bg-blue-500 transition-colors duration-300" />
        </div>

      </div>
    </section>
  );
};

export default BenefitsEcosystem;