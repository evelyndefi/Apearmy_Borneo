import React from 'react';

export function HowToBuy() {
  const steps = [
    {
      num: '01',
      title: 'Initialize Wallet',
      desc: 'Download Phantom, Solflare, or any Solana-compatible wallet from your official verified mobile environment or browser store.',
    },
    {
      num: '02',
      title: 'Acquire SOL',
      desc: 'Buy native Solana coin on any major trusted exchange and transfer it to your newly initialized non-custodial wallet address.',
    },
    {
      num: '03',
      title: 'Complete Swap',
      desc: 'Open the Jupiter transaction applet or pump.fun link, paste our confirmed contract address, and swap SOL for $APEARMY.',
    },
  ];

  const subClients = [
    {
      tag: 'Client 01',
      name: 'Phantom',
      emoji: '👻',
      url: 'https://phantom.app/ul/v1/browse/https%3A%2F%2Fjup.ag%2Fswap%2FSOL-dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump',
    },
    {
      tag: 'Client 02',
      name: 'Solflare',
      emoji: '🔆',
      url: 'https://solflare.com/swap?inputMint=So11111111111111111111111111111111111111112&outputMint=dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump',
    },
    {
      tag: 'Client 03',
      name: 'Jupiter.ag',
      emoji: '🪐',
      url: 'https://jup.ag/swap/SOL-dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump',
    },
  ];

  return (
    <section id="howtobuy" className="bg-brand-bg1 border-t border-brand-line py-20 px-5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-3.5">
          // Swap Instructions
        </div>
        <h2 className="font-display font-bold leading-[0.9] text-4xl sm:text-[55px] text-brand-text mb-3.5">
          How To Acquire<br />
          <span className="italic font-normal text-brand-green">$APEARMY</span>
        </h2>
        <div className="w-10 h-0.5 bg-gradient-to-r from-brand-green to-transparent mb-10" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-brand-line bg-brand-line rounded-xl overflow-hidden mb-7">
          {steps.map((st, i) => (
            <div
              key={i}
              className="p-6 bg-brand-surface relative overflow-hidden hover:bg-brand-surface2 transition-colors duration-200"
            >
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-green/10 border border-brand-line-g font-mono text-[7px] tracking-wider uppercase text-brand-green mb-3.5">
                Step {i + 1}
              </div>
              <div className="absolute top-3.5 right-4 font-mono text-[42px] font-bold text-brand-muted3 leading-none tracking-tighter">
                {st.num}
              </div>
              <h4 className="font-sans text-xs font-bold tracking-wider uppercase text-brand-text mb-2">
                {st.title}
              </h4>
              <p className="text-[11px] leading-relaxed text-brand-muted font-light">
                {st.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Unified swapping launcher */}
        <div className="p-6 bg-brand-surface border border-brand-line rounded-xl grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <div>
            <h4 className="font-sans text-sm font-bold tracking-wide uppercase text-brand-text">
              Launch Verified Client Ports
            </h4>
            <p className="text-[11px] leading-relaxed text-brand-muted font-light mt-1.5">
              Launch directly into third-party dApps to pre-load transaction coordinates securely into your active Solana browser-extension environment.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            {subClients.map((client, i) => (
              <a
                key={i}
                href={client.url}
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center justify-between p-3 rounded-lg border border-brand-line bg-brand-bg hover:border-brand-line-g hover:bg-brand-green/5 transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-lg">{client.emoji}</span>
                  <div>
                    <div className="font-mono text-[7px] tracking-wider uppercase text-brand-muted2">{client.tag}</div>
                    <div className="font-sans text-[11px] font-semibold text-brand-text">{client.name}</div>
                  </div>
                </div>
                <span className="text-xs text-brand-amber font-mono">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
