'use client';

import React, { useState } from 'react';

interface FAQItem {
  q: string;
  a: string;
}

const faqItems: FAQItem[] = [
  {
    q: 'Do you have withdrawal access to my exchange account?',
    a: 'NO. Onboarding strictly requires "Read" and "Trade" API permissions. You must explicitly disable "Transfer" and "Withdrawal" checkboxes when generating your API keys. Echelon Mechanics cannot transfer or withdraw funds.',
  },
  {
    q: 'Why is automated API execution capped at 50 accounts?',
    a: 'Order book fill quality degrades when aggregate volume exceeds liquidity depth. Capping automated execution at 50 accounts guarantees total client volume stays within strict slippage bounds, preserving execution quality.',
  },
  {
    q: 'Can I inspect the telemetry feed for free before committing capital?',
    a: 'Yes. Level 0 Free Telemetry provides open access to live execution dispatches, regime updates, and daily performance rollups via Telegram without requiring credit cards or API keys.',
  },
  {
    q: 'How does the engine select trades without over-trading or HFT scalping?',
    a: 'The engine uses multi-stage structural gates that naturally filter out 95%+ of market noise, averaging 3 to 5 qualified setups daily. It prioritizes asymmetric 5R+ trend expansion runners rather than fee-churning micro-scalps.',
  },
  {
    q: 'How do I connect my exchange account when I am ready to deploy?',
    a: 'Once you enter the Telegram Gateway and select an automated execution tier, our onboarding system provides step-by-step instructions to link your API keys seamlessly.',
  },
  {
    q: 'How does the engine handle balance changes or margin safeguards?',
    a: 'Position sizing is dynamically calculated via automated pre-trade margin checks before every order dispatch. If account equity breaches the $1,500 safety floor, the engine automatically halts execution.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="pt-12 pb-24 sm:pt-20 sm:pb-32 border-t border-slate-800/80 bg-[#0B0E14]">
      <div className="max-w-3xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            Operational Protocol
          </h2>
          <h3 className="font-display text-xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Frequently Asked Questions
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto font-sans leading-relaxed">
            Technical constraints, risk controls, and system architecture parameters.
          </p>
        </div>

        {/* Authoritative Objection Accordions */}
        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            const indexFormatted = `Q${String(index + 1).padStart(2, '0')}.`;

            return (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-cyan-500/40 bg-slate-900/90 shadow-[0_0_15px_rgba(0,240,255,0.05)]'
                    : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700/80'
                }`}
              >
                {/* Question Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full p-4 sm:p-5 text-left flex items-start justify-between space-x-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
                >
                  <span className="text-sm sm:text-base font-display font-bold text-white leading-snug flex items-start space-x-2.5">
                    <span className="font-mono text-cyan-400 text-xs sm:text-sm font-bold shrink-0 pt-0.5 select-none">
                      {indexFormatted}
                    </span>
                    <span>{item.q}</span>
                  </span>
                  <span className="font-mono text-cyan-400 text-lg font-bold shrink-0 ml-2 select-none">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {/* High-Contrast Answer Body */}
                {isOpen && (
                  <div
                    id={`faq-answer-${index}`}
                    className="px-4 pb-5 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-300 font-normal leading-relaxed pl-9 sm:pl-11 border-t border-slate-800/60 pt-3.5 font-sans bg-slate-950/40"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
