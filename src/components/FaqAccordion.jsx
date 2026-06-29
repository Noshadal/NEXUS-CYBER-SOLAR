import React, { useEffect, useRef, useState } from 'react';

const FaqAccordion = () => {
  const sectionRef = useRef(null);
  // State to track which accordion index is active (null means all closed)
  const [activeIndex, setActiveIndex] = useState(null);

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
      { threshold: 0.18 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleAccordion = (index) => {
    setActiveIndex((currentIndex) => (currentIndex === index ? null : index));
  };

  // 10 FAQ Data Matrix Array
  const faqData = [
    {
      q: "How does the system perform under zero-sun overcast environments?",
      a: "Our quantum-layered cells are optimized for diffuse light spectrums, pulling active energy from invisible UV bands even during heavy northern European cloud cover or winter spells."
    },
    {
      q: "What is the certified lifespan of the integrated structural architecture?",
      a: "Every nexus cell framework is forged with high-grade carbon-composite matrix overlays, certified to withstand extreme weather anomalies for 35+ years with zero grid degradation."
    },
    {
      q: "How does the autonomous AI trading protocol manage stored credits?",
      a: "The neural core tracks regional energy markets in real-time. It automatically stockpiles power during low-demand pricing and liquidates surplus reserves back into the local public grid when rates hit peak values, maximizing your passive asset yield."
    },
    {
      q: "Is the system vulnerable to EMP anomalies or cyber-attacks?",
      a: "Negative. The entire network structure operates on a decoupled, decentralized hardware mesh. Critical control systems are hardware-shielded against electromagnetic interference and isolated from public internet entry nodes."
    },
    {
      q: "What is the kinetic resistance threshold of the architectural panel layers?",
      a: "The outer layer utilizes high-impact aerospace-grade tempered glass, rated to easily survive hail impacts traveling at terminal velocities up to 140 km/h with zero micro-fracturing."
    },
    {
      q: "How long can a standard residential setup sustain full autonomy during grid failure?",
      a: "Combined with our modular cyber-battery packs, a typical estate can sustain uninterrupted baseline operations indefinitely, or heavy-load industrial output for up to 14 days without a single photon of recharge."
    },
    {
      q: "What premium global markets are currently fully certified for structural integration?",
      a: "Our blueprints are natively compliant with construction codes across North America (USA), Western Europe (Spain), and Northern Europe (Belgium), matching local structural safety standards."
    },
    {
      q: "Does the integrated architecture require physical maintenance or cleaning?",
      a: "The surfaces are treated with a permanent hydrophobic and anti-static nano-coating. Rain naturally clears away surface dust particles, reducing physical maintenance cycles to zero under normal environmental parameters."
    },
    {
      q: "How does the 3D structural mapping process work before installation?",
      a: "We use advanced aerial scanning to create a 3D digital twin of your property. Our generative design algorithm then calculates precise solar exposure angles to optimize structural integration with zero blind spots."
    },
    {
      q: "Can additional battery arrays or vehicle charging nodes be retrofitted later?",
      a: "Yes, the system architecture is entirely modular. Expansion blocks can be hot-swapped into the primary power distribution hub anytime without shutting down the residential energy loop."
    }
  ];

  return (
    <section ref={sectionRef} className="relative w-full bg-[#0a0a0a] text-white py-24 px-6 md:px-16 max-w-6xl mx-auto overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,184,0,0.12),transparent_30%)]" />
      <div className="relative rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(255,184,0,0.14),transparent_35%),rgba(17,17,17,0.95)] p-6 md:p-10 shadow-[0_0_60px_rgba(0,0,0,0.35)]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 reveal-on-scroll">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex text-[11px] font-semibold text-[#FFB800] tracking-[0.35em] uppercase">
              COMMON QUESTIONS
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight">
              Everything you might want to know
            </h2>
            <p className="text-sm md:text-base text-gray-400 leading-relaxed">
              Clear answers to the most common questions about performance, reliability, and setup.
            </p>
          </div>

          <div className="rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 px-4 py-2 text-sm text-[#FFB800] animate-float-slow">
            Quick answers, no jargon
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {faqData.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? 'border-[#FFB800]/40 bg-[#FFB800]/10 shadow-[0_0_25px_rgba(255,184,0,0.08)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="flex items-start gap-3 pr-4">
                    <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-black/40 text-[11px] font-semibold text-gray-300">
                      {index + 1}
                    </span>
                    <span className={`text-sm md:text-base font-medium leading-relaxed transition-colors duration-300 ${isOpen ? 'text-[#FFB800]' : 'text-white'}`}>
                      {item.q}
                    </span>
                  </span>

                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? 'border-[#FFB800]/40 bg-[#FFB800]/10' : 'border-white/10 bg-white/[0.03]'}`}>
                    <svg
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? 'rotate-45 text-[#FFB800]' : 'text-gray-300'}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor" 
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14" />
                      <path d="M5 12h14" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-[max-height,opacity,padding] duration-300 ease-in-out ${
                    isOpen ? 'max-h-[30rem] opacity-100 pb-5' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div>
                    <p className="px-5 pb-2 text-sm md:text-[15px] leading-7 text-gray-400 max-w-3xl">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-sm text-gray-400 reveal-on-scroll">
          Still have a question? Reach out and we’ll help you find the clearest answer.
        </div>
      </div>
    </section>
  );
};

export default FaqAccordion;