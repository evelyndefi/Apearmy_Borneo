import React from 'react';
import { MarketStats } from './types';
import { motion } from 'motion/react';

interface HeroProps {
  stats: MarketStats;
  contractAddress: string;
  onCopySuccess: () => void;
  isLoading: boolean;
}

export function Hero({ stats, contractAddress, onCopySuccess, isLoading }: HeroProps) {
  const shortAddress = `${contractAddress.slice(0, 20)}...${contractAddress.slice(-10)}`;
  const [prevPrice, setPrevPrice] = React.useState<number | null>(null);
  const [flash, setFlash] = React.useState<'up' | 'down' | null>(null);
  const [key, setKey] = React.useState(0);

  React.useEffect(() => {
    if (prevPrice !== null && stats.priceUsd !== prevPrice) {
      if (stats.priceUsd > prevPrice) {
        setFlash('up');
      } else {
        setFlash('down');
      }
      setKey((prev) => prev + 1);
      
      const timer = setTimeout(() => {
        setFlash(null);
      }, 1200);
      
      setPrevPrice(stats.priceUsd);
      return () => clearTimeout(timer);
    } else if (prevPrice === null) {
      setPrevPrice(stats.priceUsd);
    }
  }, [stats.priceUsd]);

  const formatCurrency = (val: number, isPrice = false) => {
    if (isLoading && !val) return 'Loading...';
    if (!val || isNaN(val)) return '—';
    if (isPrice) {
      return val < 0.0001 ? `$${val.toFixed(8)}` : `$${val.toFixed(6)}`;
    }
    if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}K`;
    return `$${val.toFixed(2)}`;
  };

  const copyCA = () => {
    navigator.clipboard.writeText(contractAddress);
    onCopySuccess();
  };

  return (
    <section id="hero" className="relative min-h-screen pt-20 pb-16 px-5 flex items-center overflow-hidden bg-brand-bg">
      {/* Background visual graphics */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(232,234,240,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(232,234,240,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_40%,transparent_100%)] opacity-60"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-[radial-gradient(ellipse,var(--glow-g),transparent_70%)] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left column */}
        <div className="text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-line-g bg-brand-surface text-[8px] font-mono tracking-widest uppercase text-brand-green mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green shadow-[0_0_5px_var(--green)] pip-glow"></span>
            Live on Solana · Pump.fun
          </div>
          <div className="font-mono text-[9px] tracking-widest uppercase text-brand-muted2 mb-2.5">// The Voice For The Voiceless</div>
          <h1 className="font-display font-bold leading-[0.9] text-5xl sm:text-7xl lg:text-[80px] text-brand-text mb-6">
            They <span className="text-brand-green">Rob</span><br />
            <span className="italic font-normal">Our</span> Money.<br />
            We <span className="text-brand-amber text-nowrap">Save</span><br />
            Their Home.
          </h1>
          <p className="text-sm leading-relaxed text-brand-muted font-light max-w-lg mb-8">
            A Borneo conservation protocol deployed on Solana. While malicious scams drain crypto wallets daily, the Bornean Orangutan's ancient rainforest is demolished. <strong className="font-medium text-brand-text">We turn collective outrage into an immutable lifeline.</strong>
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a
              href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
              target="_blank"
              rel="noreferrer referrer"
              className="inline-flex items-center gap-2 px-[22px] py-[11px] rounded-lg bg-brand-green text-[#fff] font-sans text-[11px] font-bold tracking-wider uppercase shadow-[0_2px_18px_var(--glow-g)] hover:bg-brand-green2 hover:-translate-y-px transition-all"
            >
              🦍 Acquire $APEARMY
            </a>
            <a
              href="#manifesto"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-line2 text-brand-muted font-sans text-[11px] font-medium tracking-wider uppercase hover:border-brand-text hover:text-brand-text transition-all"
            >
              Read The Manifesto →
            </a>
          </div>

          <div className="flex border border-brand-line rounded-lg overflow-hidden bg-brand-surface max-w-full">
            <span className="px-3 py-2 bg-brand-surface2 border-r border-brand-line font-mono text-[8px] tracking-wider uppercase text-brand-amber">
              CA
            </span>
            <span className="flex-1 min-w-0 px-3 py-2 font-mono text-[8.5px] text-brand-muted truncate select-all">
              {contractAddress}
            </span>
            <button
              onClick={copyCA}
              className="px-4 py-2 border-l border-brand-line font-mono text-[8px] tracking-wider uppercase text-brand-green hover:bg-brand-surface2 transition-all"
            >
              Copy
            </button>
          </div>
        </div>

        {/* Right column (Reactive Stats Card) */}
        <div>
          <div className="bg-brand-surface border border-brand-line rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] w-full">
            <div className="p-5 border-b border-brand-line flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5 group/card-logo">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-line-g bg-brand-surface2 flex items-center justify-center text-lg flex-shrink-0 relative">
                  <img
                    src="/images/coin-logo.png"
                    alt="$APEARMY Token"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover/card-logo:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const sibling = e.currentTarget.nextElementSibling;
                      if (sibling) sibling.classList.remove('hidden');
                    }}
                  />
                  <span className="logo-fallback">🦍</span>
                </div>
                <div>
                  <div className="text-sm font-bold tracking-tight">$APEARMY</div>
                  <div className="font-mono text-[8px] tracking-wider uppercase text-brand-muted2">Solana · Pump.fun</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-brand-line-g bg-glow-g font-mono text-[8px] tracking-wider uppercase text-brand-green">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green shadow-[0_0_5px_var(--green)] pip-glow"></span>
                Live
              </div>
            </div>

            <div className="p-5 border-b border-brand-line relative overflow-hidden">
              {flash && (
                <motion.div
                  key={`hero-glow-${key}`}
                  initial={{ opacity: 0.4, scale: 0.7 }}
                  animate={{ opacity: 0, scale: 1.3 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className={`absolute inset-0 pointer-events-none filter blur-md ${
                    flash === 'up' ? 'bg-brand-green/20' : 'bg-brand-red/20'
                  }`}
                />
              )}
              <div className="relative z-10 flex items-baseline gap-1">
                <motion.span
                  key={key}
                  initial={
                    flash === 'up'
                      ? { color: '#10b981', scale: 1.05 }
                      : flash === 'down'
                      ? { color: '#ef4444', scale: 0.96 }
                      : { color: 'rgb(241, 243, 249)', scale: 1 }
                  }
                  animate={{
                    color: 'rgb(241, 243, 249)',
                    scale: 1,
                  }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-brand-text"
                >
                  {formatCurrency(stats.priceUsd, true)}
                </motion.span>
                <span className="text-xs text-brand-muted font-light ml-1">USD</span>
              </div>
              <div className={`relative z-10 inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded text-[9px] font-mono ${stats.priceChange24h >= 0 ? 'bg-brand-green/10 text-brand-green' : 'bg-brand-red/10 text-brand-red'}`}>
                {stats.priceChange24h >= 0 ? `▲ +${stats.priceChange24h.toFixed(2)}%` : `▼ ${stats.priceChange24h.toFixed(2)}%`} (24H)
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-brand-line">
              <div className="p-4 border-b border-brand-line">
                <div className="font-mono text-[7px] tracking-widest uppercase text-brand-muted2 mb-1">Market Cap</div>
                <div className="font-mono text-xs font-medium text-brand-text">{formatCurrency(stats.marketCap)}</div>
              </div>
              <div className="p-4 border-b border-brand-line !border-t-0">
                <div className="font-mono text-[7px] tracking-widest uppercase text-brand-muted2 mb-1">24H Volume</div>
                <div className="font-mono text-xs font-medium text-brand-text">{formatCurrency(stats.volume24h)}</div>
              </div>
              <div className="p-4">
                <div className="font-mono text-[7px] tracking-widest uppercase text-brand-muted2 mb-1">Liquidity</div>
                <div className="font-mono text-xs font-medium text-brand-green">{formatCurrency(stats.liquidityUsd)}</div>
              </div>
              <div className="p-4">
                <div className="font-mono text-[7px] tracking-widest uppercase text-brand-muted2 mb-1">Tax</div>
                <div className="font-mono text-xs font-medium text-brand-green">0% / 0%</div>
              </div>
            </div>

            <div className="p-4 bg-brand-surface2 grid grid-cols-2 gap-2">
              <a
                href="https://jup.ag/swap/SOL-dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center justify-center p-2 rounded border border-brand-line font-mono text-[8px] uppercase tracking-wide text-brand-muted hover:border-brand-line-g hover:text-brand-green hover:bg-brand-surface transition-all"
              >
                Jupiter →
              </a>
              <a
                href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
                target="_blank"
                rel="noreferrer referrer"
                className="flex items-center justify-center p-2 rounded bg-brand-green text-[#fff] font-mono text-[8px] font-bold uppercase tracking-wide hover:bg-brand-green2 transition-all"
              >
                Buy Now ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
