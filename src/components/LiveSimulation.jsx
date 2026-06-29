import React, { useState, useEffect } from 'react';

const LiveSimulation = () => {
  const [timeOfDay, setTimeOfDay] = useState('12'); // 24-hour slider format (Default Noon)
  const [weather, setWeather] = useState('Sunny');

  // Computed states based on time and weather
  const [solarOutput, setSolarOutput] = useState(0);
  const [houseLoad, setHouseLoad] = useState(3.5); // Fixed 3.5 kW average home load
  const [batteryStatus, setBatteryStatus] = useState(50);
  const [gridImport, setGridImport] = useState(0);

  useEffect(() => {
    let hour = parseInt(timeOfDay);
    let weatherFactor = weather === 'Sunny' ? 1 : weather === 'Cloudy' ? 0.4 : 0.1;
    
    // Solar generation curve logic (Peak at 12 PM - 1 PM)
    let generated = 0;
    if (hour >= 6 && hour <= 18) {
      // Simple parabolic curve approximation for solar peak
      generated = 5 * Math.sin((Math.PI * (hour - 6)) / 12) * weatherFactor;
    }
    setSolarOutput(parseFloat(generated.toFixed(2)));

    // Battery & Grid logic balance
    let netPower = generated - houseLoad;
    if (netPower >= 0) {
      // Excess energy charges battery or net-meters back
      setGridImport(0);
      setBatteryStatus(Math.min(100, Math.round(50 + netPower * 10)));
    } else {
      // Deficit drawn from Grid
      setGridImport(parseFloat(Math.abs(netPower).toFixed(2)));
      setBatteryStatus(Math.max(10, Math.round(50 + netPower * 5)));
    }

  }, [timeOfDay, weather]);

  return (
    <section className="relative w-full min-h-screen bg-[#0a0a0a] text-white py-24 px-6 md:px-16 select-none flex flex-col justify-center items-center">
      
      {/* Visual Tech Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40 pointer-events-none" />

      <div className="w-full max-w-5xl z-10 space-y-12">
        
        {/* Header Segment */}
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold text-[#FFB800] tracking-[0.3em] uppercase">
            LIVE POWER VIEW
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-sans tracking-tight">
            See how your home uses energy through the day
          </h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Adjust the time and weather to see how solar production, battery use, and grid power balance out in a simple, everyday way.
          </p>
        </div>

        {/* CONTROLS INTERFACE BAR */}
        <div className="bg-[#121212]/90 border border-white/10 p-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Time Index Slider Control */}
          <div className="space-y-3">
            <div className="flex justify-between text-[11px] tracking-[0.2em] text-gray-400 uppercase">
              <span>Time of day</span>
              <span className="text-[#FFB800] font-bold">{timeOfDay}:00</span>
            </div>
            <input 
              type="range" min="0" max="23" value={timeOfDay} 
              onChange={(e) => setTimeOfDay(e.target.value)}
              className="w-full h-1 bg-black rounded-lg appearance-none cursor-pointer accent-[#FFB800] border border-white/5"
            />
          </div>

          {/* Environmental Weather Profile Selector */}
          <div className="space-y-2">
            <label className="block text-[10px] tracking-[0.2em] text-gray-400 uppercase">
              Weather today
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Sunny', 'Cloudy', 'Rainy'].map((type) => (
                <button
                  key={type} onClick={() => setWeather(type)}
                  className={`border font-mono text-xs py-2.5 tracking-wider transition-all duration-300 ${
                    weather === type 
                      ? 'border-[#FFB800] text-black bg-[#FFB800] font-bold' 
                      : 'border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* REAL-TIME SIMULATION DASHBOARD VISUALS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Status Block 01: Solar Array Output */}
          <div className="bg-[#0f0f0f] border border-white/5 p-6 space-y-4 relative overflow-hidden">
            <div className="text-[10px] text-gray-400 tracking-[0.2em] uppercase">Solar output</div>
            <div className="space-y-1">
              <div className="text-4xl font-black font-sans text-white">{solarOutput} <span className="text-sm text-gray-400">kW</span></div>
              <p className="text-[10px] text-gray-500">Energy produced by your panels</p>
            </div>
            {/* Visual Pulse Indicator based on power level */}
            <div className={`w-full h-1.5 transition-all duration-500 ${solarOutput > 3 ? 'bg-[#10B981]' : solarOutput > 0 ? 'bg-[#FFB800]' : 'bg-white/10'}`} />
          </div>

          {/* Status Block 02: House Load Status */}
          <div className="bg-[#0f0f0f] border border-white/5 p-6 space-y-4 relative overflow-hidden">
            <div className="text-[10px] text-gray-400 tracking-[0.2em] uppercase">Home usage</div>
            <div className="space-y-1">
              <div className="text-4xl font-black font-sans text-white">{houseLoad} <span className="text-sm text-gray-400">kW</span></div>
              <p className="text-[10px] text-gray-500">Typical power used in the home</p>
            </div>
            <div className="w-full h-1.5 bg-blue-500 animate-pulse" />
          </div>

          {/* Status Block 03: Grid Dependency Engine */}
          <div className="bg-[#0f0f0f] border border-white/5 p-6 space-y-4 relative overflow-hidden">
            <div className="text-[10px] text-gray-400 tracking-[0.2em] uppercase">Grid import</div>
            <div className="space-y-1">
              <div className={`text-4xl font-black font-sans ${gridImport > 0 ? 'text-orange-500' : 'text-[#10B981]'}`}>
                {gridImport} <span className="text-sm text-gray-400">kW</span>
              </div>
              <p className="text-[10px] text-gray-500">
                {gridImport > 0 ? 'Using extra power from the grid' : 'Running mostly on your own energy'}
              </p>
            </div>
            <div className={`w-full h-1.5 ${gridImport > 0 ? 'bg-orange-500 animate-pulse' : 'bg-[#10B981]'}`} />
          </div>

        </div>

      </div>
    </section>
  );
};

export default LiveSimulation;