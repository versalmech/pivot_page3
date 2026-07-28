'use client';

import React from 'react';

export default function Comparison() {
  const comparisonData = [
    {
      category: 'EXECUTION OBJECTIVE',
      negative: {
        title: 'GENERIC HFT / SCALPER BOTS',
        desc: 'Chasing micro-pips with symmetric risk (risking $100 to make $10).',
      },
      positive: {
        title: 'ECHELON ASYMMETRIC ENGINE',
        desc: 'Capturing asymmetric 5R+ structural trend expansion vectors.',
      },
    },
    {
      category: 'ORDER VOLUME & SELECTIVITY',
      negative: {
        title: 'GENERIC HFT / SCALPER BOTS',
        desc: 'High-frequency order spam firing 20–50+ trades daily across choppy ranges.',
      },
      positive: {
        title: 'ECHELON ASYMMETRIC ENGINE',
        desc: 'Selective 3–5 daily baseline; stays 100% liquid in cash when no edge exists.',
      },
    },
    {
      category: 'FEE & SLIPPAGE IMPACT',
      negative: {
        title: 'GENERIC HFT / SCALPER BOTS',
        desc: 'Massive fee churn and exchange spread drag eroding net profitability.',
      },
      positive: {
        title: 'ECHELON ASYMMETRIC ENGINE',
        desc: 'Zero fee-churn. Clean structural entries with wide, protected targets.',
      },
    },
  ];

  return (
    /* Increased Bottom Padding to Clear Floating Overlays */
    <section className="pt-8 pb-20 sm:pt-14 sm:pb-28 border-t border-[#1E293B] bg-[#0D121D]">
      <div className="max-w-4xl mx-auto px-3 sm:px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-widest text-[#38BDF8] mb-1.5">
            Execution Model Distinction
          </h2>
          <h3 className="font-display text-lg sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mb-2">
            Generic HFT & Scalper Bots vs. Echelon Engine
          </h3>
          <p className="text-[14px] sm:text-base text-[#94A3B8] font-medium leading-relaxed font-sans">
            Why high-frequency micro-scalping destroys account equity through fee churn, and how structural selection captures sustained 5R+ edge.
          </p>
        </div>

        {/* Matrix Layout */}
        <div className="rounded-xl border border-[#1E293B] bg-[#131A29]/60 divide-y divide-[#1E293B] overflow-hidden">
          {comparisonData.map((item, idx) => (
            <div key={idx} className="p-4 sm:p-5 space-y-3.5">
              {/* Category Indicator */}
              <div className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-[#38BDF8]">
                {item.category}
              </div>

              {/* Dual Column Layout with Expanded Gap */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Negative Side: Coral Red Header (#F87171) + Muted Rose Body (#FDA4AF) */}
                <div className="pl-3 border-l-2 border-[#F87171]/50 space-y-1.5">
                  <div className="font-mono text-[11px] font-bold text-[#F87171] uppercase tracking-wide flex items-center space-x-1.5">
                    <span>&times;</span>
                    <span>{item.negative.title}</span>
                  </div>
                  <p className="text-[13px] sm:text-sm text-[#FDA4AF] font-medium leading-relaxed font-sans">
                    {item.negative.desc}
                  </p>
                </div>

                {/* Positive Side: Ice Cyan Header (#38BDF8) + Muted Slate Body (#94A3B8) */}
                <div className="pl-3 border-l-2 border-[#38BDF8]/60 space-y-1.5 mt-1.5 md:mt-0">
                  <div className="font-mono text-[11px] font-bold text-[#38BDF8] uppercase tracking-wide flex items-center space-x-1.5">
                    <span>&#10003;</span>
                    <span>{item.positive.title}</span>
                  </div>
                  <p className="text-[13px] sm:text-sm text-[#94A3B8] font-medium leading-relaxed font-sans">
                    {item.positive.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
