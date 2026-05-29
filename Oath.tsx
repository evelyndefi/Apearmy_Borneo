import React from 'react';

export function Oath() {
  const pillars = [
    {
      icon: '🛡️',
      title: 'Anti-Scam Protocol',
      desc: 'Naming and fighting back against rugpulls, honeypots, and malicious developers preying on our community.',
    },
    {
      icon: '🦍',
      title: 'Wildlife Mitigation',
      desc: 'Community power channeled toward emergency Bornean Orangutan mitigation and green corridor initiatives.',
    },
    {
      icon: '🔒',
      title: 'Locked Liquidity',
      desc: '100% LP locked from launch. Verified on-chain. We put our money where our oath is.',
    },
    {
      icon: '✊',
      title: 'Community First',
      desc: 'No dev backdoor mints. No insider allocations. No owner keys. The mission belongs to everyone.',
    },
  ];

  return (
    <section id="oath" className="bg-brand-bg border-t border-brand-line text-center py-20 px-5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-4">
          // The Declaration
        </div>
        <h2 className="font-display font-bold leading-[0.88] text-5xl sm:text-7xl lg:text-[85px] text-brand-text mb-6">
          We Are The<br />
          <span className="text-brand-green">Ape</span> <span className="italic font-normal text-brand-amber text-nowrap">Army!</span>
        </h2>
        <p className="text-sm leading-relaxed text-brand-muted font-light max-w-xl mx-auto mb-12">
          We put on iron masks not to hide like gutless scam developers, but as a symbol of <strong className="font-medium text-brand-text">dried tears, unyielding solidarity</strong>, and an oath to shield those who cannot defend themselves.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-brand-line bg-brand-line rounded-xl overflow-hidden text-left">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="p-6 bg-brand-surface hover:bg-brand-surface2 transition-colors duration-200"
            >
              <div className="text-2xl mb-4.5">{p.icon}</div>
              <h4 className="font-sans text-[11px] font-bold tracking-wider uppercase text-brand-text mb-2">
                {p.title}
              </h4>
              <p className="text-xs leading-relaxed text-brand-muted font-light">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
