'use client';

import React, { useState } from 'react';

export default function AccessTiers() {
  const [isQuarterly, setIsQuarterly] = useState(false);

  return (
    <section id="tiers" className="pt-10 pb-20 sm:pt-16 sm:pb-28 border-t border-borderSubtle/60 bg-grid-pattern">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-wide text-emeraldAccent mb-2">
            System Integration Ladder
          </h2>
          <h3 className="font-display text-xl sm:text-3xl font-bold text-textMain tracking-tight mb-2">
            System Subscriptions & Integration Tiers
          </h3>
          <p className="text-xs sm:text-sm text-textSub leading-relaxed font-sans">
            Tier structures reflect dedicated server thread allocation, order queue priority, and exchange-level risk enforcement.
          </p>
        </div>

        {/* Billing Cycle Toggle */}
        <div className="flex items-center justify-center space-x-3 mb-8">
          <span className={`text-xs font-mono uppercase tracking-wide ${!isQuarterly ? 'text-textMain font-bold' : 'text-textMuted'}`}>
            Monthly
          </span>
          <button
            onClick={() => setIsQuarterly(!isQuarterly)}
            className="w-12 h-6 rounded-full bg-panel border border-borderSubtle p-0.5 transition-colors relative focus:outline-none"
            aria-label="Toggle Billing Cycle"
          >
            <div
              className={`w-5 h-5 rounded-full bg-emeraldAccent transition-transform duration-200 shadow-md ${
                isQuarterly ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center space-x-1.5">
            <span className={`text-xs font-mono uppercase tracking-wide ${isQuarterly ? 'text-textMain font-bold' : 'text-textMuted'}`}>
              Quarterly
            </span>
            <span className="px-2 py-0.5 rounded bg-emeraldMuted border border-emeraldBorder text-emeraldAccent font-mono text-[10px] font-bold">
              SAVE ~18%
            </span>
          </div>
        </div>

        {/* Tier Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Level 0: Free Telemetry */}
          <div className="w-full max-w-md mx-auto lg:max-w-none p-5 rounded-xl bg-panel/90 border border-borderSubtle shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-textMuted uppercase tracking-wide">
                  Level 0
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emeraldMuted text-emeraldAccent border border-emeraldBorder">
                  Public Audit
                </span>
              </div>
              <h4 className="font-display text-base font-bold text-textMain mb-1">Free Telemetry</h4>
              <p className="text-xs text-textSub mb-3 font-sans leading-relaxed">
                Zero-cost performance observation and real-time execution audit.
              </p>

              <div className="mb-3">
                <div className="flex items-baseline space-x-1 font-mono">
                  <span className="text-xl font-bold text-textMain tracking-tight">$0</span>
                  <span className="text-textMuted text-xs font-sans">/forever</span>
                </div>
                <div className="text-[10px] text-textMuted font-mono mt-0.5">
                  Open Telegram audit channel
                </div>
              </div>

              <hr className="border-borderSubtle/80 mb-3" />

              <ul className="space-y-2 mb-5 text-xs text-textSub font-sans">
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Standard-delivery Telegram alerts</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Daily & weekly performance rollups</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Live market regime status updates</span>
                </li>
                <li className="flex items-start space-x-2 text-textMuted/50">
                  <span className="shrink-0">✕</span>
                  <span className="line-through">Sub-second priority dispatch</span>
                </li>
              </ul>
            </div>

            <a
              href="https://t.me/echelonmech_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded bg-emeraldMuted border border-emeraldBorder text-emeraldAccent font-semibold text-xs tracking-wide uppercase text-center hover:bg-emeraldAccent hover:text-canvas transition-colors font-sans"
            >
              Join Free Channel
            </a>
          </div>

          {/* Level 1: Paid Telemetry */}
          <div className="w-full max-w-md mx-auto lg:max-w-none p-5 rounded-xl bg-panel/90 border border-borderSubtle shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-textMuted uppercase tracking-wide">
                  Level 1
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-borderSubtle/50 text-textSub">
                  Discretionary Feed
                </span>
              </div>
              <h4 className="font-display text-base font-bold text-textMain mb-1">Paid Telemetry</h4>
              <p className="text-xs text-textSub mb-3 font-sans leading-relaxed">
                Sub-second Telegram dispatch with exact entry, target, and SL levels.
              </p>

              <div className="mb-3">
                <div className="flex items-baseline space-x-1 font-mono">
                  <span className="text-xl font-bold text-textMain tracking-tight">
                    ${isQuarterly ? '219' : '89'}
                  </span>
                  <span className="text-textMuted text-xs font-sans">
                    /{isQuarterly ? 'quarter' : 'month'}
                  </span>
                </div>
                <div className="text-[10px] text-textMuted font-mono mt-0.5">
                  Billed {isQuarterly ? 'quarterly' : 'monthly'} • Manual execution
                </div>
              </div>

              <hr className="border-borderSubtle/80 mb-3" />

              <ul className="space-y-2 mb-5 text-xs text-textSub font-sans">
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Instant sub-second Telegram dispatch</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Exact entry, TP, and SL price levels</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Trailing bracket management alerts</span>
                </li>
                <li className="flex items-start space-x-2 text-textMuted/50">
                  <span className="shrink-0">✕</span>
                  <span className="line-through">Automated API execution</span>
                </li>
              </ul>
            </div>

            <a
              href="https://t.me/echelonmech_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded bg-borderSubtle hover:bg-slate-700 text-textMain font-semibold text-xs tracking-wide uppercase text-center transition-colors font-sans"
            >
              Connect Telemetry
            </a>
          </div>

          {/* Level 2: Automated Engine */}
          <div className="relative w-full max-w-md mx-auto lg:max-w-none p-5 rounded-xl bg-panel/90 border-2 border-emeraldAccent/60 shadow-2xl flex flex-col justify-between">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded bg-emeraldAccent text-canvas font-mono text-[10px] font-bold tracking-wide uppercase shadow-md">
              Most Popular
            </div>

            <div>
              <div className="flex items-center justify-between mb-3 mt-1">
                <span className="font-mono text-xs font-semibold text-emeraldAccent uppercase tracking-wide">
                  Level 2
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emeraldMuted text-emeraldAccent border border-emeraldBorder">
                  Shared Queue
                </span>
              </div>
              <h4 className="font-display text-base font-bold text-textMain mb-1">Automated Engine</h4>
              <p className="text-xs text-textSub mb-3 font-sans leading-relaxed">
                Direct sub-second API order routing for mid-tier equity ($2k – $10k).
              </p>

              <div className="mb-3">
                <div className="flex items-baseline space-x-1 font-mono">
                  <span className="text-xl font-bold text-textMain tracking-tight">
                    ${isQuarterly ? '429' : '169'}
                  </span>
                  <span className="text-textMuted text-xs font-sans">
                    /{isQuarterly ? 'quarter' : 'month'}
                  </span>
                </div>
                <div className="text-[10px] text-textMuted font-mono mt-0.5">
                  Billed {isQuarterly ? 'quarterly' : 'monthly'} • Non-custodial API
                </div>
              </div>

              <hr className="border-borderSubtle/80 mb-3" />

              <ul className="space-y-2 mb-5 text-xs text-textSub font-sans">
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Automated trade & SL/TP order dispatch</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Automated pre-trade margin calculations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>$1,500 hard drawdown preservation floor</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Isolated Margin account routing</span>
                </li>
              </ul>
            </div>

            <a
              href="https://t.me/echelonmech_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded bg-emeraldAccent hover:bg-sky-300 text-canvas font-semibold text-xs tracking-wide uppercase text-center transition-colors shadow-md shadow-emeraldAccent/10 font-sans"
            >
              Deploy Engine
            </a>
          </div>

          {/* Level 3: Institutional Gateway */}
          <div className="w-full max-w-md mx-auto lg:max-w-none p-5 rounded-xl bg-panel/90 border border-borderSubtle shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-textMuted uppercase tracking-wide">
                  Level 3
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emeraldMuted text-emeraldAccent border border-emeraldBorder">
                  Priority Queue
                </span>
              </div>
              <h4 className="font-display text-base font-bold text-textMain mb-1">Institutional Engine</h4>
              <p className="text-xs text-textSub mb-3 font-sans leading-relaxed">
                Priority order queue routing for high capital ($15k – $50k equity).
              </p>

              <div className="mb-3">
                <div className="flex items-baseline space-x-1 font-mono">
                  <span className="text-xl font-bold text-textMain tracking-tight">
                    ${isQuarterly ? '899' : '349'}
                  </span>
                  <span className="text-textMuted text-xs font-sans">
                    /{isQuarterly ? 'quarter' : 'month'}
                  </span>
                </div>
                <div className="text-[10px] text-textMuted font-mono mt-0.5">
                  Billed {isQuarterly ? 'quarterly' : 'monthly'} • Priority thread
                </div>
              </div>

              <hr className="border-borderSubtle/80 mb-3" />

              <ul className="space-y-2 mb-5 text-xs text-textSub font-sans">
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Priority order queue for minimal slippage</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Multi-account API slot support</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Customizable position risk multipliers</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-emeraldAccent font-bold shrink-0">✓</span>
                  <span>Dedicated server execution thread</span>
                </li>
              </ul>
            </div>

            <a
              href="https://t.me/echelonmech_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded bg-emeraldMuted/60 border border-emeraldBorder text-textMain font-semibold text-xs tracking-wide uppercase text-center hover:bg-emeraldAccent hover:text-canvas transition-colors font-sans shadow-md"
            >
              Deploy Gateway
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
