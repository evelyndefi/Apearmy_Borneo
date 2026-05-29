import React from 'react';

export function Roadmap() {
  const phases = [
    {
      status: 'complete',
      statusText: '✓ Complete',
      phaseText: 'Phase 1 · Q2 2026',
      title: 'Awakening & Launch',
      items: [
        'Community portal & manifesto live',
        '$APEARMY fair launch on Pump.fun',
        '100% liquidity locked on-chain',
        'Initial Ape Army ranks: 2,000 soldiers',
      ],
    },
    {
      status: 'live',
      statusText: '◉ Live Stage',
      phaseText: 'Phase 2 · Q3 2026',
      title: 'Iron Mask NFT Drop',
      items: [
        'Steel Masked Ape unique NFT collection',
        'Monthly SOL snapshot for long-term holders',
        'CoinGecko & CMC listings',
        'First wildlife partnership announced',
      ],
    },
    {
      status: 'upcoming',
      statusText: '↑ Upcoming',
      phaseText: 'Phase 3 · Q4 2026',
      title: 'CEX Expansion Wave',
      items: [
        'Tier-2 centralized exchange listings',
        'On-chain donation trackers live',
        'Green highway buffer corridors established',
        'Community governance voting launch',
      ],
    },
    {
      status: 'upcoming',
      statusText: '↑ Upcoming',
      phaseText: 'Phase 4 · 2027',
      title: 'Real-World Impact',
      items: [
        'Verified Borneo conservation partnership',
        'Green corridor funding milestone on-chain',
        'Tier-1 CEX listings',
        'Ape Army DAO fully operational',
      ],
    },
  ];

  return (
    <section id="roadmap" className="bg-brand-bg border-t border-brand-line py-20 px-5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-3.5">
          // Strategic Phases
        </div>
        <h2 className="font-display font-bold leading-[0.9] text-4xl sm:text-[55px] text-brand-text mb-3.5">
          Mission<br />
          <span className="italic font-normal text-brand-green">Roadmap</span>
        </h2>
        <div className="w-10 h-0.5 bg-gradient-to-r from-brand-green to-transparent mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4.5">
          {phases.map((ph, idx) => (
            <div
              key={idx}
              className="p-[22px] bg-brand-surface border border-brand-line rounded-lg hover:border-brand-line2 transition-colors duration-200"
            >
              <div className="flex items-center justify-between flex-wrap gap-1.5 mb-2">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[7px] tracking-wider uppercase ${
                    ph.status === 'complete'
                      ? 'border border-brand-line-g bg-brand-green/10 text-brand-green'
                      : ph.status === 'live'
                      ? 'border border-brand-line-a bg-brand-amber/5 text-brand-amber'
                      : 'border border-brand-line text-brand-muted2'
                  }`}
                >
                  {ph.statusText}
                </span>
                <span className="font-mono text-[8px] tracking-[0.18em] uppercase text-brand-muted2">
                  {ph.phaseText}
                </span>
              </div>
              
              <h4 className="font-sans text-xs font-bold tracking-wider uppercase text-brand-text mb-2.5">
                {ph.title}
              </h4>

              <ul className="space-y-1.5">
                {ph.items.map((it, i) => (
                  <li
                    key={i}
                    className="text-[11px] text-brand-muted font-light pl-3 relative leading-relaxed"
                  >
                    <span className="absolute left-0 text-brand-green font-bold">·</span>
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
