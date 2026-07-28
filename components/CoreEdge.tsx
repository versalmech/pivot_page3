'use client';

import React from 'react';

export default function CoreEdge() {
  return (
    <section id="edge" className="py-8 sm:py-14 border-t border-[#1E293B] bg-[#0D121D]">
      <div className="max-w-5xl mx-auto px-3 sm:px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-wide text-[#38BDF8] mb-1.5">
            Quantitative System Thesis
          </h2>
          <h3 className="font-display text-lg sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mb-2">
            The Three Pillars of Our Quantitative Edge
          </h3>
          {/* Mirrored Slate-400 (#94A3B8) 14px Subtext */}
          <p className="text-[14px] sm:text-base text-[#94A3B8] font-medium leading-relaxed font-sans">
            How Echelon Mechanics eliminates fee churn, rejects micro-pips, and executes systematic risk-free runner management.
          </p>
        </div>

        {/* 3 Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {/* Pillar 01 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#131A29] border border-[#1E293B] flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center font-mono font-bold text-xs text-[#38BDF8] mb-2.5">
                01
              </div>
              <h4 className="font-display text-[15px] sm:text-base font-bold text-[#F8FAFC] mb-1.5">
                Organic Structural Selection
              </h4>
              {/* Mirrored Slate-400 (#94A3B8) 13px Body Text */}
              <p className="text-[13px] sm:text-sm text-[#94A3B8] font-medium leading-relaxed font-sans mb-3">
                Zero HFT order spam or blind firing. Multi-stage confluence gates naturally filter out 95%+ of intra-day market noise, averaging <strong className="text-[#F8FAFC] font-semibold">3 to 5 qualified setups daily</strong> (7 being a rare volatility anomaly).
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#1E293B] font-mono text-[11px] sm:text-xs font-semibold text-[#38BDF8]">
              Cash Liquid in Range Regimes
            </div>
          </div>

          {/* Pillar 02 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#131A29] border border-[#1E293B] flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center font-mono font-bold text-xs text-[#38BDF8] mb-2.5">
                02
              </div>
              <h4 className="font-display text-[15px] sm:text-base font-bold text-[#F8FAFC] mb-1.5">
                5R+ Extended Trend Vectors
              </h4>
              {/* Mirrored Slate-400 (#94A3B8) 13px Body Text */}
              <p className="text-[13px] sm:text-sm text-[#94A3B8] font-medium leading-relaxed font-sans mb-3">
                Rejects micro-pip scalping and symmetric risk profiles (risking $100 to make $10). Built specifically to capture multi-wave trend expansions with target distributions weighted toward <strong className="text-[#F8FAFC] font-mono font-semibold">5R+ or higher</strong>.
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#1E293B] font-mono text-[11px] sm:text-xs font-semibold text-[#38BDF8]">
              Asymmetric Return Profile
            </div>
          </div>

          {/* Pillar 03 */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#131A29] border border-[#1E293B] flex flex-col justify-between">
            <div>
              <div className="w-7 h-7 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center font-mono font-bold text-xs text-[#38BDF8] mb-2.5">
                03
              </div>
              <h4 className="font-display text-[15px] sm:text-base font-bold text-[#F8FAFC] mb-1.5">
                Algorithmic Scale-Out Protocol
              </h4>
              {/* Mirrored Slate-400 (#94A3B8) 13px Body Text */}
              <p className="text-[13px] sm:text-sm text-[#94A3B8] font-medium leading-relaxed font-sans mb-3">
                Initial structural targets trigger automatic partial profit realization while shifting the stop-loss directly to entry—rendering the remaining core position <strong className="text-[#F8FAFC] font-semibold">100% risk-free</strong>.
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#1E293B] font-mono text-[11px] sm:text-xs font-semibold text-[#38BDF8]">
              Zero Tail-Risk Exposure
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}