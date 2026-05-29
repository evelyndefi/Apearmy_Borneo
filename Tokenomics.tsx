import React from 'react';
import { DonutChart } from './DashboardCharts';

export function Tokenomics() {
  const items = [
    {
      color: '#10b981',
      title: 'Core Liquidity Pool',
      desc: 'Locked via pump.fun instantly. Trust parameters locked down.',
      pct: '85%',
    },
    {
      color: '#d97706',
      title: 'Marketing & Campaigns',
      desc: 'Vested for global campaigns and centralized exchange marketing.',
      pct: '5%',
    },
    {
      color: '#dc2626',
      title: 'Conservation Fund',
      desc: 'Directly feeds the Borneo Orangutan Survival Foundation.',
      pct: '10%',
    },
  ];

  return (
    <section id="tokenomics" className="bg-brand-bg border-t border-brand-line py-20 px-5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-3.5">
          // Verifiable Coin Maths
        </div>
        <h2 className="font-display font-medium leading-[0.9] text-4xl sm:text-[55px] text-brand-text mb-3.5">
          Supply<br />
          <span className="italic font-normal text-brand-green">Architecture</span>
        </h2>
        <div className="w-10 h-0.5 bg-gradient-to-r from-brand-green to-transparent mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-10 lg:gap-14 items-start">
          {/* Left Chart Panel */}
          <div className="flex flex-col items-center">
            <div className="p-6 bg-brand-surface border border-brand-line rounded-2xl w-full flex flex-col items-center">
              <DonutChart />
              <div className="mt-6 p-2.5 rounded border border-brand-line bg-brand-surface w-full flex items-center justify-between">
                <span className="font-mono text-[8px] tracking-wider uppercase text-brand-muted2">Burn Proof</span>
                <span className="font-mono text-[10px] text-brand-amber font-semibold">420M Locked Permanently</span>
              </div>
            </div>
          </div>

          {/* Right Descriptions */}
          <div className="space-y-3">
            <div className="flex flex-col gap-2.5">
              {items.map((it, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3.5 p-4 bg-brand-surface border border-brand-line rounded-lg transition-colors hover:border-brand-line2"
                >
                  <span
                    className="w-2 h-2 rounded-sm flex-shrink-0"
                    style={{ backgroundColor: it.color }}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans text-[11px] font-semibold tracking-wide uppercase text-brand-text">
                      {it.title}
                    </h4>
                    <p className="text-[11px] leading-relaxed text-brand-muted font-light mt-0.5">
                      {it.desc}
                    </p>
                  </div>
                  <span className="font-mono text-lg font-bold text-brand-amber flex-shrink-0">
                    {it.pct}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 p-3.5 bg-brand-surface border border-brand-line rounded-lg flex items-center justify-between flex-wrap gap-2.5">
              <div>
                <div className="font-mono text-[8px] tracking-widest uppercase text-brand-muted2">Total Supply</div>
                <div className="font-mono text-xs font-bold text-brand-text mt-0.5">1,000,000,000 $APEARMY</div>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-brand-red/5 border border-brand-red/15 font-mono text-[7px] tracking-wider uppercase text-brand-red">
                🔥 420M Locked
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
