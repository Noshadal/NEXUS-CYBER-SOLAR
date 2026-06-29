import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BenefitsEcosystem from './components/BenefitsEcosystem';
import CinematicParallax from './components/CinematicParallax';
import FaqAccordion from './components/FaqAccordion';
import IngestionTerminal from './components/IngestionTerminal';
import TerminalFooter from './components/TerminalFooter';
import BillCalculator from './components/BillCalculator';
import LiveSimulation from './components/LiveSimulation'; // 🛠️ Step A: Naya component top par import kiya

// Bulletproof Smooth Hash Scroll Handler Injection
const HashScrollHandler = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (pathname === '/' && hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, pathname]);

  return null;
};

// Home Container Layer Layout
const Home = () => {
  return (
    <>
      <div id="frame-start">
        <HeroSection />
      </div>
      <div id="about">
        <BenefitsEcosystem />
      </div>
      <div id="technology">
        <CinematicParallax />
      </div>
      <div id="infrastructure">
        <FaqAccordion />
      </div>
      <div id="services">
        <IngestionTerminal />
      </div>
    </>
  );
};

function App() {
  
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <Router>
      <HashScrollHandler />

      <div className="relative min-h-screen bg-[#0a0a0a] text-white antialiased selection:bg-[#FFB800] selection:text-black">
        
        {/* Navigation Layer Overlay */}
        <Navbar />

        {/* Main Application Matrix Viewports */}
        <main>
          <Routes>
            {/* 1. Base Main Landing Screen */}
            <Route path="/" element={<Home />} />
            
            {/* 2. Isolated Calculator Diagnostics Screen */}
            <Route path="/calculator" element={<BillCalculator />} />
            
            {/* 🛠️ Step B: YAHA ROUTE LAGAYA HAY — Dedicated Live System Grid Dispatcher */}
            <Route path="/live-simulation" element={<LiveSimulation />} />
          </Routes>
        </main>

        {/* Global Structural Bottom Interface */}
        <TerminalFooter />

      </div>
    </Router>
  );
}

export default App;