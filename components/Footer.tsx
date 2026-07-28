'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-canvas border-t border-borderSubtle/80 text-textSub text-xs pt-10 pb-24 sm:pb-12">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          {/* Brand Identification */}
          <div className="md:col-span-2 space-y-2.5">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 rounded bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center font-mono font-bold text-xs text-cyan-400">
                EM
              </div>
              <span className="font-semibold text-textMain text-sm tracking-tight">
                Echelon Mechanics
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs max-w-sm font-sans">
              Automated risk architecture for perpetual futures. Native exchange-level stop-loss orders, sub-second API routing, and zero subjective intervention.
            </p>
          </div>

          {/* Infrastructure Links */}
          <div>
            <h5 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wide mb-2.5">
              Infrastructure
            </h5>
            <ul className="space-y-2 text-xs text-slate-400 font-sans">
              <li><a href="#tiers" className="hover:text-white transition-colors">Free Telemetry Feed</a></li>
              <li><a href="#tiers" className="hover:text-white transition-colors">Paid Telemetry Feed</a></li>
              <li><a href="#tiers" className="hover:text-white transition-colors">Automated Execution Engine</a></li>
              <li><a href="#performance" className="hover:text-white transition-colors">Performance Audit</a></li>
            </ul>
          </div>

          {/* Security Protocols */}
          <div>
            <h5 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wide mb-2.5">
              Security
            </h5>
            <ul className="space-y-2 text-xs text-slate-400 font-sans">
              <li><a href="#faq" className="hover:text-white transition-colors">Restricted API Scope</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Non-Custodial Security</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Exchange-Native SL</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Sub-Account Setup</a></li>
            </ul>
          </div>

          {/* Gateway Direct */}
          <div>
            <h5 className="font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wide mb-2.5">
              Gateway
            </h5>
            <ul className="space-y-2 text-xs text-slate-400 font-sans">
              <li>
                <a
                  href="https://t.me/echelonmech_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400 hover:text-cyan-300 hover:underline transition-all font-mono"
                >
                  Telegram Gateway &rarr;
                </a>
              </li>
              <li><a href="#faq" className="hover:text-white transition-colors">System FAQ</a></li>
            </ul>
          </div>
        </div>

        <hr className="border-borderSubtle/60 mb-6" />

        {/* Legal & Copyright with Mobile Safety Padding */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-textMuted font-mono font-num text-center sm:text-left">
          <div>
            &copy; 2026 Echelon Mechanics Systems. All rights reserved.
          </div>
          <div className="max-w-md font-sans text-textMuted">
            Trading perpetual futures involves substantial financial risk. Past model performance is non-indicative of future results.
          </div>
        </div>
      </div>
    </footer>
  );
}
