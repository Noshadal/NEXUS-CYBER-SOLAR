import React from 'react';

const TerminalFooter = () => {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. FLOATING FIXED WHATSAPP WIDGET (Hamesha Screen Par Fixed Rahega) */}
      <div className="fixed bottom-6 right-6 z-50 group">
        <a 
          href="https://wa.me/34871110221" // Image wala number link kiya hai
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#34 600 48 34 44' style orange or green] bg-gradient-to-r from-[#FFB800] to-[#E65C00] rounded-full shadow-[0_0_20px_rgba(255,184,0,0.3)] hover:shadow-[0_0_30px_rgba(255,184,0,0.6)] transition-all duration-300 transform hover:scale-110 active:scale-95"
          aria-label="Direct WhatsApp Transmission"
        >
          {/* High-Tech Custom Messaging Icon SVG */}
          <svg className="w-7 h-7 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          
          {/* Tooltip text on Hover */}
          <span className="absolute right-16 bg-[#121212] border border-white/10 text-white font-mono text-[10px] tracking-widest px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none uppercase">
            // SECURE.COMM_LINK
          </span>
        </a>
      </div>


      {/* 2. THE IMAGE-INSPIRED MINIMALIST FOOTER */}
      <footer className="w-full bg-[#0a0a0a] text-white border-t border-white/10 select-none relative z-40 py-16 px-6 md:px-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
          
          {/* LEFT COMPONENT: The Abstract Solar Horizon Logo (Matches uploaded design) */}
           <div className="flex items-center gap-3">
          {/* Futuristic Custom Logo */}
          <div className="relative w-6 h-6 border-2 border-[#FFB800] rotate-45 flex items-center justify-center animate-pulse">
            <div className="w-1.5 h-1.5 bg-[#FFB800] rounded-full"></div>
          </div> {/* <-- FIX: Yahan bracket sahi kar diya hai */}
          {/* Brand Name */}
          <span className="text-white text-sm md:text-base font-mono font-bold tracking-[0.2em] select-none">
            NEXUS CYBER-SOLAR
          </span>
        </div>
          {/* CENTER COMPONENT: Clean Monospace Contact Segment */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#FFB800] tracking-[0.2em] uppercase">
              CONTACT US
            </h4>
            <div className="font-mono text-xs text-gray-400 space-y-1.5 tracking-wide">
              <p>Tel. <span className="text-white font-sans font-medium">+34 600 48 34 44</span></p>
              <p>WhatsApp: <span className="text-white font-sans font-medium">+34 871 110 221</span></p>
              <p className="pt-1">
                @ <a href="mailto:info@solarbyzen.com" className="text-gray-400 hover:text-white underline decoration-white/10 underline-offset-4 transition-colors">
                  info@solarbyzen.com
                </a>
              </p>
            </div>
          </div>

          {/* RIGHT COMPONENT: Slanted Social Link Connect Hub */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold text-[#FFB800] tracking-[0.2em] uppercase">
              CONNECT
            </h4>
            <div className="flex items-center gap-3">
              {/* Rendered Circle Social Anchors using premium clean layout matching the picture */}
              {[
                { name: 'LN', path: 'https://linkedin.com' },
                { name: 'YT', path: 'https://youtube.com' },
                { name: 'IG', path: 'https://instagram.com' },
                { name: 'FB', path: 'https://facebook.com' }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 bg-[#121212] flex items-center justify-center font-mono text-[10px] text-gray-400 hover:text-black hover:bg-white hover:border-white transition-all duration-300 shadow-md font-bold"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* UTILITY BOTTOM FRAME COMPLIANCE STRIP */}
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono tracking-wider text-gray-600">
          <div>
            © 2026 NEXUS CYBER-SOLAR. ALL SYSTEMS OPERATIONAL.
          </div>
          <button 
            onClick={scrollToTop}
            className="text-gray-500 hover:text-white bg-white/5 border border-white/10 px-3 py-1.5 transition-all duration-300 active:scale-95 uppercase"
          >
            [ BACK TO FRAME_START ↑ ]
          </button>
        </div>
      </footer>
    </>
  );
};

export default TerminalFooter;