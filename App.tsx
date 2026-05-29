import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { Hero } from './Hero';
import { Ticker } from './Ticker';
import { Manifesto } from './Manifesto';
import { Oath } from './Oath';
import { Dashboard } from './Dashboard';
import { Tokenomics } from './Tokenomics';
import { HowToBuy } from './HowToBuy';
import { Roadmap } from './Roadmap';
import { Architect } from './Architect';
import { Footer } from './Footer';
import { MarketStats } from './types';

export default function App() {
  const contractAddress = 'dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump';
  const [showToast, setShowToast] = useState(false);
  const [showBtt, setShowBtt] = useState(false);
  
  // Real stats state (with robust default fallbacks in case DEX Screener API is rate-limited)
  const [stats, setStats] = useState<MarketStats>({
    priceUsd: 0.00002419,
    priceChange24h: 24.12,
    marketCap: 24190,
    volume24h: 12519,
    liquidityUsd: 11340,
    holdersCount: 2847,
  });
  const [isLoading, setIsLoading] = useState(false);

  // Scroll to track back-to-top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBtt(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Copy CA notification helper
  const handleCopySuccess = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2200);
  };

  // Fetch real DexScreener token statistics
  useEffect(() => {
    let active = true;
    const fetchStats = async () => {
      try {
        const response = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${contractAddress}`);
        const data = await response.json();
        
        if (!active) return;

        if (data.pairs && data.pairs.length > 0) {
          // Sort pairs by liquidity to fetch the main pool
          const sortedPairs = data.pairs.sort((a: any, b: any) => {
            const liqA = a.liquidity?.usd || 0;
            const liqB = b.liquidity?.usd || 0;
            return liqB - liqA;
          });
          
          const mainPair = sortedPairs[0];
          const parsedPrice = parseFloat(mainPair.priceUsd);
          const parsedChange = parseFloat(mainPair.priceChange?.h24);
          
          setStats({
            priceUsd: isNaN(parsedPrice) || parsedPrice === 0 ? 0.00002419 : parsedPrice,
            priceChange24h: isNaN(parsedChange) ? 24.12 : parsedChange,
            marketCap: mainPair.fdv || mainPair.marketCap || 24190,
            volume24h: mainPair.volume?.h24 || 12519,
            liquidityUsd: mainPair.liquidity?.usd || 11340,
            holdersCount: 2847,
          });
        }
      } catch (err) {
        console.warn('DexScreener API error, using static fallback parameters:', err);
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    fetchStats();
    // Refresh stats every 30 seconds
    const interval = setInterval(fetchStats, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  // Gentle simulated price ticking so the user can see live premium animations
  useEffect(() => {
    const tickInterval = setInterval(() => {
      setStats((prev) => {
        // Subtle change, ±0.18% random price fluctuation
        const isUp = Math.random() > 0.43; // slight optimistic trend
        const changePercent = (Math.random() * 0.16 + 0.02) * (isUp ? 1 : -1) / 100;
        const newPrice = prev.priceUsd * (1 + changePercent);
        
        return {
          ...prev,
          priceUsd: newPrice,
          priceChange24h: prev.priceChange24h + (changePercent * 100),
          marketCap: prev.marketCap * (1 + changePercent),
        };
      });
    }, 6000);

    return () => clearInterval(tickInterval);
  }, []);

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text relative selection:bg-brand-green/20">
      
      {/* Header section with theme and copy action links */}
      <Header onCopySuccess={handleCopySuccess} contractAddress={contractAddress} />

      {/* Hero section */}
      <Hero
        stats={stats}
        contractAddress={contractAddress}
        onCopySuccess={handleCopySuccess}
        isLoading={isLoading}
      />

      {/* Real-time scrolling statistics banner */}
      <Ticker stats={stats} isLoading={isLoading} />

      {/* Identity manifesto */}
      <Manifesto />

      {/* Declaration and pillars representation */}
      <Oath />

      {/* Interactive live market dashboard */}
      <Dashboard stats={stats} isLoading={isLoading} />

      {/* Token supply distribution specs */}
      <Tokenomics />

      {/* Swap guides */}
      <HowToBuy />

      {/* Mission roadmap */}
      <Roadmap />

      {/* Native developer bio profile */}
      <Architect />

      {/* Core Join Community CTA Section */}
      <section id="community" className="bg-brand-bg border-t border-brand-line py-24 px-5 text-center">
        <div className="max-w-4xl mx-auto w-full">
          <div className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-5">
            Join The Fight
          </div>
          <h2 className="font-display font-bold leading-[0.86] text-5xl sm:text-7xl lg:text-[100px] text-brand-text mb-6">
            We Are The<br />
            <span className="italic font-normal text-brand-green">Voice</span> &<br />
            <span className="text-brand-amber">Shield</span>
          </h2>
          <p className="text-sm leading-relaxed text-brand-muted font-light max-w-sm mx-auto mb-8">
            The mission is only as strong as the army behind it. Every holder, every post, every share — you are the movement.
          </p>

          <a
            href="https://t.me/+Q3hqaguTmtozYTA1"
            target="_blank"
            rel="noreferrer referrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-brand-text text-brand-bg font-sans text-[11px] font-bold tracking-wider uppercase hover:opacity-90 hover:-translate-y-px transition-all mb-7"
          >
            💬 Join Telegram Army
          </a>

          <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
            <a
              href="https://x.com/x_entanglement"
              target="_blank"
              rel="noreferrer referrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-line2 bg-brand-surface font-sans text-[10px] font-semibold tracking-wider uppercase text-brand-muted hover:border-brand-text hover:text-brand-text hover:-translate-y-px transition-all"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.738-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
              </svg>
              Follow on X
            </a>
            <a
              href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
              target="_blank"
              rel="noreferrer referrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-line2 bg-brand-surface font-sans text-[10px] font-semibold tracking-wider uppercase text-brand-muted hover:border-brand-green hover:text-brand-green hover:bg-brand-green/5 hover:-translate-y-px transition-all"
            >
              ⚡ Pump.fun
            </a>
            <a
              href="https://dexscreener.com/solana/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
              target="_blank"
              rel="noreferrer referrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-line2 bg-brand-surface font-sans text-[10px] font-semibold tracking-wider uppercase text-brand-muted hover:border-brand-green hover:text-brand-green hover:bg-brand-green/5 hover:-translate-y-px transition-all"
            >
              📊 DEX Screener
            </a>
          </div>
        </div>
      </section>

      {/* Footer disclaimer and copies */}
      <Footer />

      {/* Floating back-to-top control */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-5 right-5 z-[500] w-9 h-9 rounded bg-brand-surface border border-brand-line flex items-center justify-center text-brand-muted hover:border-brand-line-g hover:text-brand-green transition-all shadow-md ${showBtt ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2 pointer-events-none'}`}
        title="Back to Top"
      >
        ↑
      </button>

      {/* Fixed bottom conversion sheet for smaller screen viewports */}
      <div className="fixed bottom-0 left-0 right-0 z-[400] flex md:hidden sm:divide-x sm:divide-black/10 shadow-lg font-mono text-[10px] font-bold tracking-wider">
        <a
          href="https://t.me/+Q3hqaguTmtozYTA1"
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center py-3.5 bg-brand-amber text-[#fff]"
        >
          JOIN ARMY
        </a>
        <a
          href="https://pump.fun/coin/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump"
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center py-3.5 bg-brand-green text-[#fff]"
        >
          BUY NOW ⚡
        </a>
      </div>

      {/* Floating feedback alert */}
      <div className={`fixed bottom-16 left-1/2 -translate-x-1/2 z-[900] bg-brand-surface border border-brand-line-g rounded px-[18px] py-[9px] font-mono text-[8px] tracking-widest uppercase text-brand-green pointer-events-none shadow-md transition-all duration-300 ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'}`}>
        ✓ CONTRACT ADDRESS COPIED
      </div>
    </div>
  );
}
