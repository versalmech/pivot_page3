'use client';

import React from 'react';

export default function Hero() {
  const totalSeats = 50;
  const occupiedSeats = 12;

  return (
    <section className="relative pt-4 pb-8 sm:pt-12 sm:pb-14 overflow-hidden bg-[#0D121D]">
      <div className="max-w-4xl mx-auto px-3 sm:px-4 text-center relative z-10">
        
        {/* Selective Gate Micro-Badge */}
        <div className="inline-flex items-center gap-1.5 p-1 px-2.5 rounded-md bg-[#131A29] border border-[#1E293B] mb-3 shadow-sm">
          <div className="flex items-center space-x-1 px-1.5 py-0.5 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/30 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#38BDF8] tracking-wide uppercase whitespace-nowrap">
              Selective Gate
            </span>
          </div>
          <span className="font-mono text-[11px] sm:text-xs font-num text-[#94A3B8] font-medium truncate">
            <strong className="text-[#F8FAFC] font-bold">{occupiedSeats}</strong>/{totalSeats} Enrolled
          </span>
        </div>

        {/* H1 Main Headline */}
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold text-[#F8FAFC] tracking-tight mb-3 leading-snug">
          Automated Execution Engineered on <br className="hidden sm:inline" />
          <span className="text-[#38BDF8]">5+ Years of Quantitative Data</span>
        </h1>

        {/* Subtext Paragraph */}
        <p className="text-[14px] sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-5 leading-relaxed font-medium px-1 font-sans">
          Direct API trade routing for tier-1 perpetual futures exchanges. Multi-stage structural gates filter 95%+ of market noise—naturally yielding 3 to 5 qualified setups daily with asymmetric 5R+ scale-out architecture.
        </p>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 mb-6">
          <a
            href="https://t.me/echelonmech_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-2.5 rounded bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0D121D] font-bold text-xs tracking-wide uppercase transition-all flex items-center justify-center space-x-1.5 font-sans shadow-md shadow-[#38BDF8]/10"
          >
            <span>Access Live Telemetry</span>
            <span className="font-mono text-xs">&rarr;</span>
          </a>
          <a
            href="#edge"
            className="w-full sm:w-auto px-5 py-2.5 rounded bg-[#131A29] border border-[#1E293B] hover:border-[#334155] text-[#F8FAFC] font-semibold text-xs tracking-wide uppercase transition-all flex items-center justify-center font-sans"
          >
            Core Structural Edge
          </a>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 border-t border-[#1E293B]">
          <div className="p-2 sm:p-3 rounded-lg bg-[#131A29] border border-[#1E293B] text-center">
            <div className="font-display text-lg sm:text-2xl font-bold text-[#38BDF8] mb-0.5 tracking-tight font-mono">
              5.00
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-[#94A3B8] uppercase tracking-wide leading-tight font-medium">
              5-Yr Profit Factor
            </div>
          </div>

          <div className="p-2 sm:p-3 rounded-lg bg-[#131A29] border border-[#1E293B] text-center">
            <div className="font-display text-lg sm:text-2xl font-bold text-[#F87171] mb-0.5 tracking-tight font-mono">
              -4.82%
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-[#94A3B8] uppercase tracking-wide leading-tight font-medium">
              Max Drawdown
            </div>
          </div>

          <div className="p-2 sm:p-3 rounded-lg bg-[#131A29] border border-[#1E293B] text-center">
            <div className="font-display text-lg sm:text-2xl font-bold text-[#38BDF8] mb-0.5 tracking-tight font-mono">
              &lt;120ms
            </div>
            <div className="text-[11px] sm:text-xs font-mono text-[#94A3B8] uppercase tracking-wide leading-tight font-medium">
              Execution Speed
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
