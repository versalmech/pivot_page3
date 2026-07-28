'use client';

import React, { useState } from 'react';

type AuditWindow = '7d' | '30d' | '5yr';

interface MetricRow {
  label: string;
  value: string;
  colorClass: string;
}

interface WindowAuditData {
  title: string;
  metrics: MetricRow[];
}

const AUDIT_DATA: Record<AuditWindow, WindowAuditData> = {
  '7d': {
    title: '7-DAY LIVE EXECUTION METRICS',
    metrics: [
      { label: '7-Day Net Realized', value: '+18.4 R', colorClass: 'text-[#38BDF8]' },
      { label: '7-Day Win Rate', value: '65.4% (17/26 Dispatches)', colorClass: 'text-[#F8FAFC]' },
      { label: 'Max Period Drawdown', value: '-1.20 R', colorClass: 'text-[#F87171]' },
      { label: 'Average Risk-to-Reward', value: '1 : 3.10', colorClass: 'text-[#38BDF8]' },
    ],
  },
  '30d': {
    title: '30-DAY LIVE EXECUTION METRICS',
    metrics: [
      { label: '30-Day Net Realized', value: '+52.8 R', colorClass: 'text-[#38BDF8]' },
      { label: '30-Day Win Rate', value: '68.2% (71/104 Dispatches)', colorClass: 'text-[#F8FAFC]' },
      { label: 'Max Period Drawdown', value: '-2.45 R', colorClass: 'text-[#F87171]' },
      { label: 'Average Risk-to-Reward', value: '1 : 3.25', colorClass: 'text-[#38BDF8]' },
    ],
  },
  '5yr': {
    title: '5-YEAR WALK-FORWARD BACKTEST AUDIT',
    metrics: [
      { label: '5-Year Profit Factor', value: '5.00', colorClass: 'text-[#38BDF8]' },
      { label: 'Historical Win Rate', value: '68.4% (50,000+ Cycles)', colorClass: 'text-[#F8FAFC]' },
      { label: '5-Year Max Drawdown', value: '-4.82%', colorClass: 'text-[#F87171]' },
      { label: 'Average Risk-to-Reward', value: '1 : 3.40', colorClass: 'text-[#38BDF8]' },
    ],
  },
};

export default function PerformanceAudit() {
  const [activeTab, setActiveTab] = useState<AuditWindow>('7d');
  const activeData = AUDIT_DATA[activeTab];

  return (
    <section className="pt-8 pb-20 sm:pt-14 sm:pb-28 border-t border-[#1E293B] bg-[#0D121D]">
      <div className="max-w-4xl mx-auto px-3 sm:px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-xs font-mono font-semibold uppercase tracking-widest text-[#38BDF8] mb-1.5">
            Verifiable Track Record
          </h2>
          <h3 className="font-display text-lg sm:text-2xl font-bold text-[#F8FAFC] tracking-tight mb-2">
            Rolling Performance & Historical Audit
          </h3>
          <p className="text-[14px] sm:text-base text-[#94A3B8] font-medium leading-relaxed font-sans">
            Inspect live rolling execution metrics alongside 5+ years of walk-forward model backtest parameters.
          </p>
        </div>

        {/* Tab Controls Track */}
        <div className="flex justify-center mb-6">
          <div className="grid grid-cols-3 gap-2 w-full max-w-md p-1 bg-[#131A29] rounded-xl border border-[#1E293B]">
            {(['7d', '30d', '5yr'] as AuditWindow[]).map((tabKey) => {
              const labels: Record<AuditWindow, string> = {
                '7d': 'Rolling 7 Days',
                '30d': 'Rolling 30 Days',
                '5yr': '5-Year Model History',
              };
              const isActive = activeTab === tabKey;

              return (
                <button
                  key={tabKey}
                  onClick={() => setActiveTab(tabKey)}
                  className={`py-2 px-1 rounded-lg font-mono text-[11px] sm:text-xs font-semibold transition-all text-center leading-tight ${
                    isActive
                      ? 'bg-[#0D121D] text-[#38BDF8] border border-[#38BDF8]/40 shadow-sm shadow-[#38BDF8]/10'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC] border border-transparent'
                  }`}
                >
                  {labels[tabKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Outer Panel Container */}
        <div className="rounded-xl border border-[#1E293B] bg-[#131A29]/80 p-4 sm:p-6 mb-8">
          <div className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-[#38BDF8] mb-4">
            {activeData.title}
          </div>

          {/* Individual Framed Metric Cards Flow */}
          <div className="space-y-2.5">
            {activeData.metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-3.5 sm:p-4 rounded-lg bg-[#0D121D] border border-[#1E293B] flex items-center justify-between gap-2"
              >
                <span className="text-[12px] sm:text-sm font-medium text-[#94A3B8] font-sans shrink-0">
                  {m.label}
                </span>
                <span className={`font-mono text-[12px] sm:text-base font-bold text-right tracking-tight ${m.colorClass}`}>
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Telemetry Stream Callout */}
        <div className="rounded-xl border border-[#1E293B] bg-[#131A29] p-5 sm:p-6 text-center">
          <h4 className="font-display text-base sm:text-lg font-bold text-[#F8FAFC] mb-2">
            Inspect Live Telemetry Stream
          </h4>
          <p className="text-[13px] sm:text-sm text-[#94A3B8] font-medium max-w-lg mx-auto mb-5 leading-relaxed font-sans">
            Monitor real-time trade alerts, target brackets, and fill timestamps as they execute on live market data—zero account setup required.
          </p>
          <a
            href="https://t.me/echelonmech_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-3 rounded bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#0D121D] font-bold text-xs tracking-wide uppercase transition-all font-sans shadow-lg shadow-[#38BDF8]/20"
          >
            <span>Access Live Telemetry</span>
            <span className="font-mono text-xs ml-1.5">&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
