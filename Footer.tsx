import React from 'react';

export function Footer() {
  return (
    <footer className="bg-brand-bg1 border-t border-brand-line pt-12 pb-6 px-5 sm:px-7 text-left">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-brand-line w-full">
        <div className="col-span-2 md:col-span-1">
          <div className="font-sans text-base font-extrabold tracking-wide mb-2.5">APE <em className="text-brand-green font-normal">ARMY</em></div>
          <p className="text-[11px] leading-relaxed text-brand-muted font-light max-w-xs">
            A Borneo conservation protocol deployed on Solana. Uniting decentralized crypto security parameters with direct on-the-ground wildlife mitigation. Fighting scams. Protecting the innocent.
          </p>
        </div>
        <div>
          <div className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-muted2 mb-3.5">Navigate</div>
          <ul className="space-y-2 text-[11px] font-sans font-light text-brand-muted">
            <li><a href="#manifesto" className="hover:text-brand-green transition-colors">Manifesto</a></li>
            <li><a href="#oath" className="hover:text-brand-green transition-colors">The Oath</a></li>
            <li><a href="#dashboard" className="hover:text-brand-green transition-colors">Live Data</a></li>
            <li><a href="#tokenomics" className="hover:text-brand-green transition-colors">Supply</a></li>
            <li><a href="#roadmap" className="hover:text-brand-green transition-colors">Roadmap</a></li>
          </ul>
        </div>
        <div>
          <div className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-muted2 mb-3.5">Acquire</div>
          <ul className="space-y-2 text-[11px] font-sans font-light text-brand-muted">
            <li><a href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">Pump.fun</a></li>
            <li><a href="https://jup.ag/swap/SOL-dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">Jupiter Swap</a></li>
            <li><a href="https://phantom.app" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">Phantom</a></li>
            <li><a href="https://solflare.com" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">Solflare</a></li>
            <li><a href="https://dexscreener.com/solana/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">DEX Screener</a></li>
          </ul>
        </div>
        <div>
          <div className="font-mono text-[8px] tracking-[0.22em] uppercase text-brand-muted2 mb-3.5">Community</div>
          <ul className="space-y-2 text-[11px] font-sans font-light text-brand-muted">
            <li><a href="https://x.com/x_entanglement" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">X / Twitter</a></li>
            <li><a href="https://t.me/+Q3hqaguTmtozYTA1" target="_blank" rel="noreferrer" className="hover:text-brand-green transition-colors">Telegram Army</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left w-full">
        <div className="font-mono text-[8px] tracking-wide text-brand-muted2">
          $APEARMY © 2026 · Solana · dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump
        </div>
        <div className="text-[10px] text-brand-muted2 font-light max-w-lg leading-normal md:text-right">
          $APEARMY is a meme token for entertainment and community purposes. Not financial advice. Always DYOR. Crypto assets carry substantial security risks and physical price volatility.
        </div>
      </div>
    </footer>
  );
}
