'use client';

import React, { useState, useEffect } from 'react';

interface NavbarProps {
  occupiedSeats?: number;
  totalSeats?: number;
}

export default function Navbar({ occupiedSeats = 12, totalSeats = 50 }: NavbarProps) {
  const [latency, setLatency] = useState(86);

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * (112 - 82 + 1)) + 82);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800/80 bg-[#0D121D]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 h-11 sm:h-14 flex items-center justify-between">
        {/* Brand Lockup */}
        <div className="flex items-center space-x-2 shrink-0">
          <div className="w-5 h-5 sm:w-7 sm:h-7 rounded bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <span className="font-mono text-[9px] sm:text-[11px] font-bold text-cyan-400">EM</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-display font-bold text-white tracking-tight text-[11px] sm:text-sm leading-none whitespace-nowrap">
              ECHELON <span className="text-slate-400 font-normal">MECHANICS</span>
            </span>
            <span className="font-mono text-[7.5px] sm:text-[9.5px] text-slate-400 tracking-widest leading-none mt-0.5 whitespace-nowrap uppercase">
              QUANTITATIVE INFRASTRUCTURE
            </span>
          </div>
        </div>

        {/* Persistent Sticky Controls */}
        <div className="flex items-center space-x-1.5 sm:space-x-3 shrink-0">
          {/* Real-time Latency Ping */}
          <div className="hidden md:flex items-center space-x-2 px-2.5 py-1 rounded bg-slate-900/80 border border-slate-800 font-mono text-xs whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-400">ROUTE:</span>
            <span className="text-cyan-400 font-num font-semibold">{latency}ms</span>
          </div>

          {/* Persistent Scroll-Lock Seat Scarcity Pill */}
          <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 font-mono text-[10px] sm:text-xs whitespace-nowrap shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse sm:hidden" />
            <span className="text-cyan-400 font-bold font-num whitespace-nowrap">
              {occupiedSeats}/{totalSeats}
            </span>
            <span className="text-slate-300 hidden sm:inline font-semibold">ENROLLED</span>
          </div>

          {/* Sticky CTA Button */}
          <a
            href="https://t.me/echelonmech_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 rounded bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0D121D] font-bold text-[10px] sm:text-xs tracking-wide uppercase transition-all font-sans whitespace-nowrap shadow-md shadow-[#38BDF8]/10 flex items-center space-x-1"
          >
            <span>Telemetry</span>
            <span className="font-mono text-[10px] sm:text-xs">&rarr;</span>
          </a>
        </div>
      </div>
    </header>
  );
}
