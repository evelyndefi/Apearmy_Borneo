import React from 'react';
import { OptimizedImage } from './OptimizedImage';

export function Architect() {
  const projects = [
    { name: 'BorneoGreen Core', sub: 'Solana Verified Program' },
    { name: 'Aperage V1 Alpha', sub: 'Solana Verified Program' },
  ];

  return (
    <section id="dev" className="bg-brand-bg1 border-t border-brand-line py-20 px-5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-3.5">
          // Verifiable Authority
        </div>
        <h2 className="font-display font-bold leading-[0.9] text-center text-4xl sm:text-[55px] text-brand-text mb-3.5">
          The Architect<br />
          Behind <span className="italic font-normal text-brand-green">$APEARMY</span>
        </h2>
        <div className="w-10 h-0.5 bg-gradient-to-r from-brand-green to-transparent mx-auto mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-11 items-start">
          {/* Left card */}
          <div className="bg-brand-surface border border-brand-line rounded-xl overflow-hidden w-full">
            <div className="p-5.5 border-b border-brand-line flex flex-col items-center gap-3 text-center">
              <OptimizedImage
                src="/images/dev-avatar.jpg"
                alt="x_entanglement"
                fallbackIcon="🦧"
                fallbackText=""
                aspectRatioClassName="aspect-square w-16 h-16 !rounded-full"
              />
              <div className="font-sans text-[15px] font-bold tracking-tight text-brand-text">x_entanglement</div>
              <div className="font-mono text-[8px] tracking-[0.18em] uppercase text-brand-muted2">
                Deployer Forces · Solana Contract Signer
              </div>
              
              <div className="flex gap-1.5 flex-wrap justify-center mt-1">
                <span className="px-2 py-0.5 rounded-sm border border-brand-line-g bg-brand-green/15 text-[7px] font-mono tracking-wider uppercase text-brand-green">
                  Owner Revoked
                </span>
                <span className="px-2 py-0.5 bg-brand-blue/10 border border-brand-blue/18 text-[7px] font-mono tracking-wider uppercase text-brand-blue">
                  Verified
                </span>
              </div>
            </div>

            <div className="p-3.5 space-y-2">
              <a
                href="https://x.com/x_entanglement"
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center justify-between p-2 rounded border border-brand-line hover:border-brand-line-g hover:bg-brand-green/5 transition-all text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-brand-text">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.738-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                    </svg>
                  </span>
                  <span className="font-mono text-[8px] tracking-wider uppercase text-brand-muted">Verify on X</span>
                </div>
                <span className="text-brand-amber text-[10px]">&rarr;</span>
              </a>

              <a
                href="https://t.me/+Q3hqaguTmtozYTA1"
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center justify-between p-2 rounded border border-brand-line hover:border-brand-line-g hover:bg-brand-green/5 transition-all text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-brand-muted font-sans text-[11px]">💬</span>
                  <span className="font-mono text-[8px] tracking-wider uppercase text-brand-muted">Telegram Community</span>
                </div>
                <span className="text-brand-amber text-[10px]">&rarr;</span>
              </a>

              <a
                href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center justify-between p-2 rounded border border-brand-line hover:border-brand-line-g hover:bg-brand-green/5 transition-all text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="text-brand-green font-sans text-xs">⚡</span>
                  <span className="font-mono text-[8px] tracking-wider uppercase text-brand-muted">Pump.Fun Coin Portal</span>
                </div>
                <span className="text-brand-amber text-[10px]">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Right descriptions and registers */}
          <div className="flex flex-col gap-3.5">
            <div className="p-5 bg-brand-surface border border-brand-line rounded-lg text-xs leading-relaxed text-brand-muted font-light">
              A Borneo native raised deep in the Kalimantan interior. Rooted in the <strong className="font-medium text-brand-text">Kutai and Banjar heritage</strong>, Dev grew up surrounded by the island's endemic wildlife, witnessing their struggles first-hand.<br /><br />
              Unlike cowardly rug developers, every deployment phase matches directly to emergency conservation buffers, dynamic conservation grants, or true gaming utility.
            </div>

            <div>
              <div className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2 mb-2.5">
                Developer Project Register
              </div>
              <div className="grid grid-cols-2 gap-2">
                {projects.map((pr, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-brand-surface border border-brand-line rounded-lg hover:border-brand-line-g transition-colors"
                  >
                    <div className="font-sans text-[10px] font-bold tracking-wider uppercase text-brand-text">
                      {pr.name}
                    </div>
                    <div className="font-mono text-[7px] tracking-wider uppercase text-brand-muted2 mt-0.5">
                      {pr.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-brand-green/5 border border-brand-line-g rounded-xl">
              <div className="font-sans text-[11px] font-bold tracking-wider uppercase text-brand-green mb-1.5">
                ✓ 100% Accountability Protocol
              </div>
              <p className="text-[11px] leading-relaxed text-brand-muted font-light">
                We verify each micro-donation stream on the public Solana ledger. No third-party brokers handle charity capital. Transparency records generated for the entire community army.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
