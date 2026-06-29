import React, { useEffect, useRef, useState } from 'react';

const IngestionTerminal = () => {
  const sectionRef = useRef(null);
  // Controlled Form States
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    message: ''
  });

  const [isDispatched, setIsDispatched] = useState(false);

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

  // Input Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Dummy Transmission Handler
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsDispatched(true);
    
    // Terminal logging response simulation
    console.log(">> TRANSMISSION INGESTED:", formData);
    
    setTimeout(() => {
      setIsDispatched(false);
      setFormData({ name: '', phone: '', email: '', location: '', message: '' });
    }, 4000);
  };

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-[#050505] px-6 py-24 text-white md:px-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,184,0,0.12),transparent_32%)]" />
      <div className="relative mx-auto max-w-6xl rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl md:p-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between reveal-on-scroll">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex rounded-full border border-[#FFB800]/30 bg-[#FFB800]/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#FFB800]">
              Get in touch
            </span>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
              Book your solar consultation
            </h2>
            <p className="text-sm leading-7 text-gray-400 sm:text-base">
              Tell us a little about your home and we’ll help you move forward with a simple, premium solar plan.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-gray-300 animate-float-slow">
            Fast reply • No pressure
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="reveal-on-scroll rounded-[1.5rem] border border-white/10 bg-black/30 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFB800]/15 text-[#FFB800]">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 3v18" />
                  <path d="M3 12h18" />
                  <path d="M5 5l14 14" />
                  <path d="M19 5L5 19" />
                </svg>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.3em] text-gray-400">Why it works</div>
                <div className="text-xl font-semibold text-white">A smooth first step</div>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-7 text-gray-400">
              <p>We keep the process simple, personal, and easy to understand.</p>
              <p>Share your details and we’ll guide you through the best next step for your home.</p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#FFB800]/20 bg-[#FFB800]/10 p-4 text-sm text-[#FFB800]">
              We usually respond within one business day.
            </div>
          </div>

          <div className="reveal-on-scroll rounded-[1.5rem] border border-white/10 bg-[rgba(255,255,255,0.03)] p-6 md:p-8" style={{ transitionDelay: '120ms' }}>
            {isDispatched ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#10B981]/15 text-2xl text-[#10B981]">
                  ✓
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#10B981]">
                  Thank you. We will contact you soon.
                </p>
                <p className="max-w-sm text-sm text-gray-400">
                  Your solar request is ready and we’ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                      Full name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                      Phone number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone"
                      className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                      Email address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]"
                    />
                  </div>

                  <div className="flex flex-col space-y-2">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                      Property location
                    </label>
                    <input
                      type="text"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Area or address"
                      className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-400">
                    Project details
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us a little about your home or solar goal"
                    className="w-full resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full overflow-hidden rounded-full border border-[#FFB800] bg-[#FFB800] px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,184,0,0.25)]"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Send my request
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IngestionTerminal;