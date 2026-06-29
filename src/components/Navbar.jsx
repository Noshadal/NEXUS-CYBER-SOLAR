import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Location check karne ke liye

  const navbarClipPath = "polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)";
  const buttonClipPath = "polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)";

  // Links Array: Dono naye routes (/calculator aur /live-simulation) yahan link hain
  const navLinks = [
    { name: 'ABOUT', path: '/#about' },
    { name: 'SERVICES', path: '/#services' },
    { name: 'TECHNOLOGY', path: '/#technology' },
    { name: 'ROI CALCULATOR', path: '/calculator' }, 
    { name: 'LIVE DISPATCH', path: '/live-simulation' }, // Naya Feature Screen Route
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-4 pt-4 md:px-8">
      <div 
        className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-3 bg-[#121212]/60 backdrop-blur-md border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] transition-all duration-300"
        style={{ clipPath: navbarClipPath }}
      >
        
        {/* Left Section: Logo Identity */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 focus:outline-none">
            <div className="relative w-6 h-6 border-2 border-[#FFB800] rotate-45 flex items-center justify-center animate-pulse">
              <div className="w-1.5 h-1.5 bg-[#FFB800] rounded-full"></div>
            </div>
            <span className="text-white text-sm md:text-base font-mono font-bold tracking-[0.2em] select-none">
              NEXUS CYBER-SOLAR
            </span>
          </Link>
        </div>

        {/* Center Section: Desktop Dynamic Routing Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative text-xs font-mono font-medium tracking-widest transition-colors duration-300 group py-1 ${
                location.pathname === link.path ? 'text-[#FFB800]' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FFB800] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Right Section: Core CTA Action Trigger */}
        <div className="flex items-center gap-4">
          <Link to="/calculator">
            <button
              className="hidden sm:block relative border border-[#FFB800] text-white font-mono font-bold text-xs tracking-wider px-5 py-2.5 bg-transparent overflow-hidden transition-all duration-300 hover:text-black group"
              style={{ clipPath: buttonClipPath }}
            >
              <span className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0" />
              <span className="relative z-10 flex items-center gap-2">
                ⚡ INITIALIZE CORE
              </span>
            </button>
          </Link>

          {/* Mobile Hamburg Toggle Menu */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white focus:outline-none p-1"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Responsive Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-[#121212]/95 backdrop-blur-lg border border-white/10 p-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-sm font-mono text-gray-300 hover:text-[#FFB800] tracking-widest py-2 border-b border-white/5"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/calculator" onClick={() => setIsOpen(false)}>
            <button
              className="w-full relative border border-[#FFB800] text-white font-mono font-bold text-xs tracking-wider py-3 mt-2 bg-transparent overflow-hidden"
              style={{ clipPath: buttonClipPath }}
            >
              ⚡ INITIALIZE CORE
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;