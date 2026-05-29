import React from 'react';
import { MarketStats } from './types';
import { motion } from 'motion/react';

interface TickerProps {
  stats: MarketStats;
  isLoading: boolean;
}

export function Ticker({ stats, isLoading }: TickerProps) {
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

  const formatValue = (num: number, isPrice = false) => {
    if (isLoading && !num) return '—';
    if (!num || isNaN(num)) return '—';
    if (isPrice) {
      return num < 0.0001 ? `$${num.toFixed(8)}` : `$${num.toFixed(6)}`;
    }
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  };

  const deltaText = stats.priceChange24h >= 0 ? `+${stats.priceChange24h.toFixed(2)}%` : `${stats.priceChange24h.toFixed(2)}%`;

  const items = [
    { label: 'Price', val: formatValue(stats.priceUsd, true), green: true },
    { label: 'MCap', val: formatValue(stats.marketCap) },
    { label: 'Vol 24H', val: formatValue(stats.volume24h) },
    { label: 'Liquidity', val: formatValue(stats.liquidityUsd), green: true },
    { label: '24H Δ', val: deltaText, green: stats.priceChange24h >= 0, red: stats.priceChange24h < 0 },
    { label: 'Chain', val: 'Solana' },
    { label: 'Tax', val: '0% / 0%', green: true },
    { label: 'LP', val: 'Locked', green: true },
    { label: 'Platform', val: 'Pump.fun' },
    { label: 'Mission', val: 'Borneo 🦍', green: true },
  ];

  // Repeat items to establish fluid seamless marquee
  const repeatedItems = [...items, ...items, ...items];

  return (
    <div className="relative z-10 w-full overflow-hidden bg-brand-bg1 border-t border-b border-brand-line py-3">
      <div className="flex w-max tick-scroll-class pl-[100%] md:pl-[50%]">
        {repeatedItems.map((it, idx) => {
          const isPriceItem = it.label === 'Price';
          return (
            <div key={idx} className="flex items-center gap-2.5 px-6 border-r border-brand-line whitespace-nowrap relative overflow-hidden">
              {isPriceItem && flash && (
                <motion.div
                  key={`ticker-glow-${key}`}
                  initial={{ opacity: 0.35, scale: 0.7 }}
                  animate={{ opacity: 0, scale: 1.3 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className={`absolute inset-0 pointer-events-none filter blur-sm ${
                    flash === 'up' ? 'bg-brand-green/20' : 'bg-brand-red/20'
                  }`}
                />
              )}
              <span className="relative z-10 w-1 h-1 rounded-full bg-brand-line2" />
              <span className="relative z-10 font-mono text-[8px] tracking-[0.18em] uppercase text-brand-muted2">{it.label}</span>
              {isPriceItem ? (
                <motion.span
                  key={`ticker-price-${key}`}
                  initial={
                    flash === 'up'
                      ? { color: '#10b981', scale: 1.1, y: -0.5 }
                      : flash === 'down'
                      ? { color: '#ef4444', scale: 0.9, y: 0.5 }
                      : { color: '#10b981', scale: 1, y: 0 }
                  }
                  animate={{
                    color: '#10b981',
                    scale: 1,
                    y: 0,
                  }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="relative z-10 font-mono text-[9.5px] font-bold tracking-tight text-brand-green"
                >
                  {it.val}
                </motion.span>
              ) : (
                <span className={`relative z-10 font-mono text-[9.5px] font-bold tracking-tight ${it.green ? 'text-brand-green' : it.red ? 'text-brand-red' : 'text-brand-text'}`}>
                  {it.val}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
