'use client';

import React from 'react';

export default function SecurityArchitecture() {
  const securityPillars = [
    {
      index: '01',
      title: 'Restricted API Scope',
      content: (
        <>
          API keys are generated strictly with{' '}
          <strong className="text-[#F8FAFC] font-semibold">Read</strong> and{' '}
          <strong className="text-[#F8FAFC] font-semibold">Trade</strong> permissions. Transfer and withdrawal checkboxes are explicitly disabled upon creation.
        </>
      ),
    },
    {
      index: '02',
      title: 'Exchange-Native Stop-Loss',
      content: (
        <>
          Stop-loss orders are submitted directly to the{' '}
          <strong className="text-[#F8FAFC] font-semibold">exchange order book</strong> upon fill. Risk is isolated to individual position margin under{' '}
          <strong className="text-[#F8FAFC] font-semibold">Isolated Margin</strong> mode.
        </>
      ),
    },
    {
      index: '03',
      title: 'Algorithmic Scale-Out',
      content: (
        <>
          Initial structural targets trigger partial profit scaling and shift stop-loss to entry—securing risk-free position status to ride asymmetric{' '}
          <strong className="text-[#F8FAFC] font-mono font-semibold">5R+</strong> runners.
        </>
      ),
    },
  ];

  return (
    <section className="pt-8 pb-20 sm:pt-14 sm:pb-28 border-t border-[#1E293B] bg-[#0D121D]">
      <div className="max-w-4xl mx-auto px-3 sm:px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-widest text-[#38BDF8] mb-1.5">
            Account Security & API Constraints
          </h2>
          <h3 className="font-display text-lg sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mb-2">
            Non-Custodial API Risk Architecture
          </h3>
          <p className="text-[14px] sm:text-base text-[#94A3B8] font-medium leading-relaxed font-sans">
            Your funds remain on supported tier-1 exchanges at all times. Echelon Mechanics operates strictly via automated trade routing without withdrawal permissions.
          </p>
        </div>

        {/* Security Pillars */}
        <div className="space-y-3 sm:space-y-4">
          {securityPillars.map((pillar) => (
            <div
              key={pillar.index}
              className="p-4 sm:p-5 rounded-xl bg-[#131A29] border border-[#1E293B] flex flex-col space-y-2.5"
            >
              <div className="w-7 h-7 rounded bg-[#38BDF8]/10 border border-[#38BDF8]/30 flex items-center justify-center font-mono font-bold text-xs text-[#38BDF8]">
                {pillar.index}
              </div>
              <h4 className="font-display text-[15px] sm:text-base font-bold text-[#F8FAFC]">
                {pillar.title}
              </h4>
              <p className="text-[12px] sm:text-sm text-[#94A3B8] font-medium leading-relaxed font-sans">
                {pillar.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
