import React, { useState } from 'react';

const BillCalculator = () => {
  // Calculator States
  const [currentBill, setCurrentBill] = useState('');
  const [unitsSpent, setUnitsSpent] = useState('');
  const [solarSize, setSolarSize] = useState('5');
  const [calculatedBill, setCalculatedBill] = useState(null);
  const [solarGeneration, setSolarGeneration] = useState(0);
  const [savings, setSavings] = useState(0);

  // Sun Tracker & Angle States
  const [direction, setDirection] = useState('South');
  const [tilt, setTilt] = useState('20');

  // Logic to calculate efficiency
  const getEfficiency = () => {
    let base = 100;
    if (direction === 'North') base -= 40;
    if (direction === 'East' || direction === 'West') base -= 15;
    if (tilt === '0') base -= 10;
    if (tilt === '45') base -= 15;
    return Math.max(10, base);
  };

  const efficiency = getEfficiency();

  const handleCalculate = (e) => {
    e.preventDefault();
    const billNum = parseFloat(currentBill);
    const unitsNum = parseFloat(unitsSpent);
    const kwSize = parseFloat(solarSize);

    if (isNaN(billNum) || isNaN(unitsNum)) return;

    const baseGeneration = kwSize * 120;
    const adjustedGeneration = Math.round(baseGeneration * (efficiency / 100));
    setSolarGeneration(adjustedGeneration);

    const remainingUnits = Math.max(0, unitsNum - adjustedGeneration);
    const averageUnitRate = billNum / unitsNum; 
    const newEstimatedBill = Math.round(remainingUnits * averageUnitRate);
    
    setCalculatedBill(newEstimatedBill);
    setSavings(Math.max(0, billNum - newEstimatedBill));
  };

  const panelClipPath = "polygon(0% 0%, 100% 0%, 90% 100%, 10% 100%)";

  return (
    <section id="calculator" className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden bg-[#0a0a0a] px-6 py-24 text-white md:px-16 select-none">
      <style>{`
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>

      <div className="z-10 w-full max-w-5xl space-y-10">
        <div className="space-y-4 text-center">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.35em] text-[#FFB800]">
              [ SMART SOLAR ESTIMATE ]
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            See how much solar could save you
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Enter your current bill and usage to get a clear estimate of your future monthly savings.
          </p>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-[#121212]/80 p-8 backdrop-blur-md">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                  Current month bill amount
                </label>
                <input
                  type="number"
                  required
                  value={currentBill}
                  onChange={(e) => setCurrentBill(e.target.value)}
                  placeholder="E.G. 1200"
                  className="w-full rounded-2xl border border-white/10 bg-black/50 p-3 text-sm font-mono text-white outline-none transition-colors focus:border-[#FFB800]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                  Total energy consumed (kWh)
                </label>
                <input
                  type="number"
                  required
                  value={unitsSpent}
                  onChange={(e) => setUnitsSpent(e.target.value)}
                  placeholder="E.G. 650"
                  className="w-full rounded-2xl border border-white/10 bg-black/50 p-3 text-sm font-mono text-white outline-none transition-colors focus:border-[#FFB800]"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                  Target solar system size
                </label>
                <select
                  value={solarSize}
                  onChange={(e) => setSolarSize(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-black p-3 text-sm font-mono text-white outline-none transition-colors focus:border-[#FFB800]"
                >
                  <option value="3">3 kW system</option>
                  <option value="5">5 kW system</option>
                  <option value="10">10 kW system</option>
                  <option value="15">15 kW system</option>
                </select>
              </div>

              <button
                type="submit"
                className="group mt-2 w-full overflow-hidden rounded-full border border-[#FFB800] bg-[#FFB800] px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,184,0,0.25)]"
              >
                <span className="flex items-center justify-center gap-2">
                  Calculate savings
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-between rounded-[1.5rem] border border-white/10 bg-[#0f0f0f] p-8">
            {calculatedBill !== null ? (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[#FFB800]/20 bg-[#FFB800]/10 p-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#FFB800]">
                    Adjusted generation ({efficiency}%)
                  </div>
                  <div className="mt-2 text-3xl font-black text-white">
                    {solarGeneration} <span className="text-sm font-medium text-gray-400">kWh / month</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                    New estimated bill
                  </div>
                  <div className="mt-2 text-3xl font-black text-white">
                    {calculatedBill} <span className="text-sm font-medium text-gray-400">/ month</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#10B981]/20 bg-[#10B981]/10 p-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#10B981]">
                    Estimated savings
                  </div>
                  <div className="mt-2 text-4xl font-black text-[#10B981]">{savings}</div>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center space-y-3">
                <div className="h-8 w-8 animate-spin rounded-full border border-white/20 border-t-[#FFB800]" />
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-gray-500">
                  Awaiting calculation data...
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-[#121212]/40 p-8">
          <div className="mb-4 text-[10px] font-mono uppercase tracking-[0.3em] text-[#FFB800]">
            Roof and environment setup
          </div>
          <div className="grid gap-8 md:grid-cols-[1fr_1fr_0.8fr]">
            <div className="space-y-2">
              <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                Roof facing direction
              </label>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black p-3 text-sm font-mono text-white outline-none transition-colors focus:border-[#FFB800]"
              >
                <option value="South">South (best)</option>
                <option value="East">East</option>
                <option value="West">West</option>
                <option value="North">North</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                Roof tilt
              </label>
              <select
                value={tilt}
                onChange={(e) => setTilt(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black p-3 text-sm font-mono text-white outline-none transition-colors focus:border-[#FFB800]"
              >
                <option value="20">15° - 25° optimal</option>
                <option value="0">0° flat</option>
                <option value="45">45° steep</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.25em] text-gray-400">
                <span>System efficiency</span>
                <span className={efficiency > 80 ? 'text-[#10B981]' : 'text-[#FFB800]'}>{efficiency}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full border border-white/10 bg-black">
                <div
                  className="h-full bg-gradient-to-r from-[#FFB800] to-[#10B981] transition-all duration-500 ease-out"
                  style={{ width: `${efficiency}%` }}
                />
              </div>
              <p className="text-[11px] uppercase leading-6 text-gray-500">
                {direction === 'South' && tilt === '20'
                  ? 'Peak solar performance setup'
                  : 'Efficiency drops with less favorable roof conditions'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BillCalculator;