import React, { useState, useEffect } from 'react';
import { PressureChart } from './DashboardCharts';
import { MarketStats, HolderInfo, TransactionItem } from './types';
import { PriceAlertsCard } from './PriceAlertsCard';

interface SwapSimulationProps {
  apePriceUsd: number;
  solPrice: number;
  onAddNewTransaction: (type: 'BUY' | 'SELL', amount: number) => void;
}

export function SwapSimulation({
  apePriceUsd,
  solPrice,
  onAddNewTransaction,
}: SwapSimulationProps) {
  const [payAmount, setPayAmount] = useState<string>('0.5');
  const [isSolToApe, setIsSolToApe] = useState(true);
  const [slippage, setSlippage] = useState<number>(1.0);
  const [isAutoSlippage, setIsAutoSlippage] = useState(false);
  
  // Transaction processing states
  const [swapState, setSwapState] = useState<'idle' | 'routing' | 'signing' | 'broadcasting' | 'done'>('idle');
  const [lastSwapResult, setLastSwapResult] = useState<{
    payAmount: number;
    receiveAmount: number;
    txHash: string;
    isSolToApe: boolean;
  } | null>(null);

  // Simulated balances
  const [solBalance, setSolBalance] = useState<number>(3.84);
  const [apeBalance, setApeBalance] = useState<number>(12500000);

  // Conversion calculations
  const numPayAmount = parseFloat(payAmount) || 0;
  
  // 1 SOL = (solPrice / apePriceUsd) APEARMY
  const solToApeRate = solPrice / apePriceUsd;
  const apeToSolRate = apePriceUsd / solPrice;
  
  const receiveAmount = isSolToApe 
    ? numPayAmount * solToApeRate 
    : numPayAmount * apeToSolRate;

  const handlePresetClick = (pct: number | 'max') => {
    if (pct === 'max') {
      const maxVal = isSolToApe ? solBalance : apeBalance;
      setPayAmount(maxVal.toString());
    } else {
      const maxVal = isSolToApe ? solBalance : apeBalance;
      setPayAmount((maxVal * pct).toFixed(4));
    }
  };

  const handleToggleDirection = () => {
    setIsSolToApe(!isSolToApe);
    // Convert current payAmount relative to direction swaps
    if (numPayAmount > 0) {
      if (isSolToApe) {
        setPayAmount(Math.round(receiveAmount).toString());
      } else {
        setPayAmount(receiveAmount.toFixed(4));
      }
    }
  };

  const handleSwapExecute = () => {
    if (numPayAmount <= 0) return;
    const maxVal = isSolToApe ? solBalance : apeBalance;
    if (numPayAmount > maxVal) {
      alert(`Insufficient balance! You have ${maxVal} ${isSolToApe ? 'SOL' : 'APEARMY'}`);
      return;
    }

    // Start conversion simulation steps
    setSwapState('routing');
    
    setTimeout(() => {
      setSwapState('signing');
      
      setTimeout(() => {
        setSwapState('broadcasting');
        
        setTimeout(() => {
          // Success state
          const txHash = `5Wf` + Math.random().toString(36).substring(2, 10).toUpperCase() + `Ape`;
          const finalPay = numPayAmount;
          const finalReceive = receiveAmount;
          
          setLastSwapResult({
            payAmount: finalPay,
            receiveAmount: finalReceive,
            txHash,
            isSolToApe,
          });

          // Deduct/Add balances
          if (isSolToApe) {
            setSolBalance(prev => Math.max(0, parseFloat((prev - finalPay).toFixed(4))));
            setApeBalance(prev => prev + Math.floor(finalReceive));
            // Trigger parent event to append transaction in feed
            onAddNewTransaction('BUY', Math.floor(finalReceive));
          } else {
            setApeBalance(prev => Math.max(0, prev - Math.floor(finalPay)));
            setSolBalance(prev => parseFloat((prev + finalReceive).toFixed(4)));
            // Trigger parent event
            onAddNewTransaction('SELL', Math.floor(finalPay));
          }

          setSwapState('done');
        }, 1200);
      }, 1200);
    }, 1000);
  };

  const handleReset = () => {
    setSwapState('idle');
    setPayAmount('0.5');
    setLastSwapResult(null);
  };

  // Pricing impacts & specs
  const priceImpact = isSolToApe ? 0.015 : 0.024;
  const minimumReceived = receiveAmount * (1 - (isAutoSlippage ? 0.5 : slippage) / 100);

  return (
    <div className="bg-brand-surface border border-brand-line rounded-lg overflow-hidden flex flex-col h-full justify-between">
      {/* Header */}
      <div className="px-4 py-3 border-b border-brand-line flex items-center justify-between">
        <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2">Web3 Swap Simulator</span>
        <span className="font-mono text-[7px] tracking-wider uppercase text-brand-green flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" />
          Solana Mainnet
        </span>
      </div>

      {swapState === 'done' && lastSwapResult ? (
        /* Success Screen */
        <div className="p-5 flex-1 flex flex-col justify-center items-center text-center">
          <div className="w-12 h-12 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mb-3 border border-brand-green/40 animate-bounce">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-brand-text mb-1">
            Swap Supercharged!
          </h3>
          <p className="font-mono text-[8.5px] text-brand-muted mb-4 px-2">
            Successfully exchanged {lastSwapResult.payAmount.toLocaleString()} {lastSwapResult.isSolToApe ? 'SOL' : 'APEARMY'} for{' '}
            <span className="text-brand-green font-bold">
              {Math.round(lastSwapResult.receiveAmount).toLocaleString()} {lastSwapResult.isSolToApe ? 'APEARMY' : 'SOL'}
            </span>
          </p>

          <div className="w-full bg-brand-bg1/60 border border-brand-line/50 rounded-md p-3 mb-5 font-mono text-[8px] space-y-2 text-left">
            <div className="flex justify-between border-b border-brand-muted3 pb-1.5">
              <span className="text-brand-muted2">STATUS</span>
              <span className="text-brand-green font-bold uppercase text-[7.5px]">CONFIRMED (ON-CHAIN)</span>
            </div>
            <div className="flex justify-between border-b border-brand-muted3 pb-1.5">
              <span className="text-brand-muted2">GAS PRICE</span>
              <span className="text-brand-text text-[7.5px]">0.00005 SOL</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-brand-muted2">SOL PROTOCOL</span>
              <span className="text-brand-green font-bold font-mono text-[7.5px]">
                {lastSwapResult.txHash}
              </span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-2.5 rounded bg-brand-green hover:bg-brand-green2 text-brand-bg1 font-sans text-[9px] font-bold tracking-wider uppercase transition-all duration-300 transform active:scale-95"
          >
            ← Swap Again
          </button>
        </div>
      ) : swapState !== 'idle' ? (
        /* Loading Stepper Screen */
        <div className="p-5 flex-1 flex flex-col justify-center items-center text-center">
          <div className="w-10 h-10 border-2 border-brand-green/20 border-t-brand-green rounded-full animate-spin mb-4" />
          <h3 className="font-mono text-[10px] uppercase tracking-widest text-brand-green font-bold animate-pulse mb-1">
            {swapState === 'routing' && 'Finding Route...'}
            {swapState === 'signing' && 'Awaiting Signature...'}
            {swapState === 'broadcasting' && 'Broadcasting Tx...'}
          </h3>
          <p className="font-mono text-[8px] text-brand-muted">
            {swapState === 'routing' && 'Inspecting raydium, jupiter & orca routes'}
            {swapState === 'signing' && 'Confirm pop-ups or ledger connection'}
            {swapState === 'broadcasting' && 'Writing transaction sequence logs to Solana Mainnet'}
          </p>

          <div className="w-48 bg-brand-surface3 h-1 rounded-full overflow-hidden mt-6 border border-brand-line/50">
            <div 
              className="h-full bg-brand-green transition-all duration-[1200ms] ease-out rounded-full"
              style={{
                width: 
                  swapState === 'routing' ? '30%' :
                  swapState === 'signing' ? '65%' :
                  '95%'
              }}
            />
          </div>
        </div>
      ) : (
        /* Normal Exchange View */
        <div className="p-4 flex-1 flex flex-col justify-between text-left">
          <div className="space-y-3">
            {/* Field 1: Pay */}
            <div className="bg-brand-bg1 border border-brand-line/75 rounded-md p-3 relative hover:border-brand-line-g transition-all">
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-[8px] text-brand-muted uppercase tracking-wider">You Pay</span>
                <span 
                  onClick={() => handlePresetClick('max')}
                  className="font-mono text-[7px] text-brand-muted2 hover:text-brand-green cursor-pointer uppercase select-none transition-colors"
                >
                  Balance: {isSolToApe ? solBalance.toLocaleString() : Math.round(apeBalance).toLocaleString()} {isSolToApe ? 'SOL' : 'APEARMY'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  placeholder="0.0"
                  className="flex-1 bg-transparent border-0 font-mono text-base font-bold text-brand-text outline-none focus:ring-0 p-0"
                  step="any"
                />
                <div className="flex items-center gap-1.5 bg-brand-surface3 border border-brand-line/80 px-2.5 py-1 rounded text-[9.5px] font-mono font-bold text-brand-text">
                  <span>{isSolToApe ? 'SOL' : 'APEARMY'}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-brand-muted3">
                {/* PRESETS */}
                <div className="flex gap-1.5">
                  {[0.1, 0.25, 0.5, 'max'].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => handlePresetClick(v as number | 'max')}
                      className="px-1.5 py-0.5 rounded border border-brand-line bg-brand-surface hover:text-brand-green hover:border-brand-green/30 font-mono text-[7px] uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                    >
                      {v === 'max' ? 'MAX' : `${(v as number) * 100}%`}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[7.5px] text-brand-muted font-light">
                  {isSolToApe 
                    ? `~$${(numPayAmount * solPrice).toFixed(2)}` 
                    : `~$${(numPayAmount * apePriceUsd).toFixed(2)}`
                  }
                </span>
              </div>
            </div>

            {/* Interchange button */}
            <div className="flex justify-center -my-2.5 relative z-10">
              <button
                type="button"
                onClick={handleToggleDirection}
                className="w-7 h-7 bg-brand-surface3 hover:bg-brand-surface border border-brand-green/30 hover:border-brand-green rounded-full flex items-center justify-center text-brand-green shadow-sm transform hover:rotate-180 transition-all duration-500 cursor-pointer group"
                title="Swap Direction"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:scale-105 transition-transform">
                  <polyline points="17 11 12 16 7 11" />
                  <polyline points="17 13 12 8 7 13" />
                </svg>
              </button>
            </div>

            {/* Field 2: Receive */}
            <div className="bg-brand-bg1 border border-brand-line/75 rounded-md p-3 hover:border-brand-line-g transition-all">
              <div className="flex justify-between items-center mb-1">
                <span className="font-mono text-[8px] text-brand-muted uppercase tracking-wider">You Receive</span>
                <span className="font-mono text-[7px] text-brand-muted2 uppercase">
                  Balance: {isSolToApe ? Math.round(apeBalance).toLocaleString() : solBalance.toLocaleString()} {isSolToApe ? 'APEARMY' : 'SOL'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-base font-bold text-brand-green truncate flex-1 py-0.5 select-all">
                  {receiveAmount > 0
                    ? isSolToApe
                      ? Math.round(receiveAmount).toLocaleString()
                      : receiveAmount.toFixed(4)
                    : '0.0'
                  }
                </div>
                <div className="flex items-center gap-1.5 bg-brand-surface3 border border-brand-line/80 px-2.5 py-1 rounded text-[9.5px] font-mono font-bold text-brand-text">
                  <span>{isSolToApe ? 'APEARMY' : 'SOL'}</span>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-brand-muted3 font-mono text-[7.5px] text-brand-muted font-light">
                <span>Rate Exchange:</span>
                <span>
                  {isSolToApe 
                    ? `1 SOL = ${Math.round(solToApeRate).toLocaleString()} APEARMY` 
                    : `1 APEARMY = ${apeToSolRate < 0.0000001 ? apeToSolRate.toFixed(8) : apeToSolRate.toFixed(6)} SOL`
                  }
                </span>
              </div>
            </div>

            {/* Slippage & Tolerance */}
            <div className="border border-brand-line/60 rounded p-2.5 bg-brand-bg1/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7.5px] text-brand-muted uppercase tracking-wider">Slippage Tolerance</span>
                <div className="flex gap-1">
                  {[0.5, 1.0, 3.0].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSlippage(s);
                        setIsAutoSlippage(false);
                      }}
                      className={`px-1.5 py-0.5 rounded font-mono text-[7px] font-bold transition-all border cursor-pointer ${
                        slippage === s && !isAutoSlippage
                          ? 'bg-brand-green/10 text-brand-green border-brand-green/30'
                          : 'bg-brand-surface border-brand-line text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      {s}%
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIsAutoSlippage(!isAutoSlippage)}
                    className={`px-1.5 py-0.5 rounded font-mono text-[7px] font-bold transition-all border cursor-pointer ${
                      isAutoSlippage
                        ? 'bg-brand-green/15 text-brand-green border-brand-green/45'
                        : 'bg-brand-surface border-brand-line text-brand-muted hover:text-brand-text'
                    }`}
                  >
                    AUTO
                  </button>
                </div>
              </div>

              {/* Advanced route indicators */}
              <div className="space-y-1.5 pt-2 border-t border-brand-muted3 font-mono text-[7.5px] uppercase text-brand-muted2">
                <div className="flex justify-between">
                  <span>Price Impact:</span>
                  <span className="text-brand-green">&lt; {priceImpact}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Minimum Out:</span>
                  <span className="text-brand-text font-semibold">
                    {minimumReceived > 0 
                      ? isSolToApe
                        ? `${Math.round(minimumReceived).toLocaleString()} APEARMY`
                        : `${minimumReceived.toFixed(4)} SOL`
                      : '0.0'
                    }
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Route Protocol:</span>
                  <span className="text-brand-text text-brand-muted">SOL → USDC → APEARMY</span>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSwapExecute}
            type="button"
            disabled={numPayAmount <= 0}
            className={`w-full py-3 rounded font-sans text-[10px] font-bold tracking-widest uppercase transition-all duration-300 mt-4 cursor-pointer text-center ${
              numPayAmount <= 0
                ? 'bg-brand-surface3 text-brand-muted2 border border-brand-line cursor-not-allowed'
                : 'bg-brand-green hover:bg-brand-green2 text-brand-bg1 font-extrabold shadow-[0_0_8px_rgba(16,185,129,0.2)]'
            }`}
          >
            {numPayAmount <= 0 ? 'ENTER AN AMOUNT' : 'SIMULATE SWAP ⚡'}
          </button>
        </div>
      )}
    </div>
  );
}

interface DashboardProps {
  stats: MarketStats;
  isLoading: boolean;
}

interface ActiveToast {
  id: string;
  title: string;
  message: string;
  price: number;
  targetPrice: number;
  direction: 'ABOVE' | 'BELOW';
  timestamp: Date;
}

export function Dashboard({ stats, isLoading }: DashboardProps) {
  const [holders, setHolders] = useState<HolderInfo[]>([]);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);
  const [solPrice, setSolPrice] = useState(173.84);
  const [activeToasts, setActiveToasts] = useState<ActiveToast[]>([]);

  // Price alert trigger callback helper
  const handlePriceAlertTrigger = (
    title: string,
    message: string,
    price: number,
    targetPrice: number,
    direction: 'ABOVE' | 'BELOW'
  ) => {
    const toastId = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ActiveToast = {
      id: toastId,
      title,
      message,
      price,
      targetPrice,
      direction,
      timestamp: new Date()
    };
    setActiveToasts(prev => [...prev, newToast]);

    // Keep it visible for 6 seconds
    setTimeout(() => {
      setActiveToasts(current => current.filter(t => t.id !== toastId));
    }, 6000);
  };

  // Fluctuating SOL price simulation for real-time fidelity
  useEffect(() => {
    const solInterval = setInterval(() => {
      setSolPrice(prev => {
        const delta = (Math.random() - 0.5) * 0.12; 
        return parseFloat((prev + delta).toFixed(2));
      });
    }, 5000);
    return () => clearInterval(solInterval);
  }, []);

  // Format currencies with proper suffixes
  const formatValue = (num: number, isPrice = false) => {
    if (isLoading && !num) return 'Loading...';
    if (!num || isNaN(num)) return '—';
    if (isPrice) {
      return num < 0.0001 ? `$${num.toFixed(8)}` : `$${num.toFixed(6)}`;
    }
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  };

  // Populate mock RPC holder metrics
  useEffect(() => {
    const defaultHolders: HolderInfo[] = [
      { rank: 1, address: '7xKp...mNq2', sharePercent: 4.82 },
      { rank: 2, address: '3bRt...8oLw', sharePercent: 3.41 },
      { rank: 3, address: 'Ef2s...1pJx', sharePercent: 2.97 },
      { rank: 4, address: 'Gh9u...4qKy', sharePercent: 2.14 },
      { rank: 5, address: 'Ij6v...7rLz', sharePercent: 1.88 },
      { rank: 6, address: 'Kl3w...0sMa', sharePercent: 1.56 },
      { rank: 7, address: 'Mn1x...3tNb', sharePercent: 1.23 },
      { rank: 8, address: 'Op8y...6uOc', sharePercent: 0.98 },
    ];
    setHolders(defaultHolders);
  }, []);

  // Helper to add user simulated swap transaction into the streaming list
  const handleAddNewTransaction = (type: 'BUY' | 'SELL', amount: number) => {
    const newTx: TransactionItem = {
      id: `user-tx-${Date.now()}-${Math.random()}`,
      type,
      wallet: 'You (Sol...Wallet)',
      amount,
      timeText: 'Just now',
      timestamp: new Date(),
    };
    setTransactions(prev => [newTx, ...prev].slice(0, 15));
  };

  // Set up live real-time streamed transaction feed simulation
  useEffect(() => {
    const wallets = ['Ax3m...9pQr', 'Bf7n...2wEs', 'Cg1o...4xTu', 'Dh8p...6yVw', 'Ei2q...8zWx', 'Fj9r...0aXy'];
    
    // Create initial transactions
    const initialTxs: TransactionItem[] = Array.from({ length: 6 }).map((_, i) => {
      const isBuy = Math.random() > 0.4;
      const amount = Math.floor(Math.random() * 2000000 + 80000);
      const wallet = wallets[Math.floor(Math.random() * wallets.length)];
      return {
        id: `init-${i}-${Date.now()}`,
        type: isBuy ? 'BUY' : 'SELL',
        wallet,
        amount,
        timeText: `${i * 12 + 5}s ago`,
        timestamp: new Date(Date.now() - i * 12000),
      };
    });
    setTransactions(initialTxs);

    // Stream new transactions periodically
    const interval = setInterval(() => {
      const isBuy = Math.random() > 0.38;
      const amount = Math.floor(Math.random() * 2000000 + 80000);
      const wallet = wallets[Math.floor(Math.random() * wallets.length)];
      
      const newTx: TransactionItem = {
        id: `tx-${Date.now()}-${Math.random()}`,
        type: isBuy ? 'BUY' : 'SELL',
        wallet,
        amount,
        timeText: 'Just now',
        timestamp: new Date(),
      };

      setTransactions(prev => {
        const updated = prev.map(tx => {
          const diffSeconds = Math.floor((Date.now() - tx.timestamp.getTime()) / 1000);
          return {
            ...tx,
            timeText: diffSeconds < 5 ? 'Just now' : `${diffSeconds}s ago`,
          };
        });
        return [newTx, ...updated].slice(0, 15);
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="dashboard" className="bg-brand-bg1 border-t border-brand-line py-20 px-5">
      <div className="max-w-6xl mx-auto w-full">
        <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.28em] text-brand-green mb-3.5">
          On-Chain Intelligence
        </div>
        <h2 className="font-display font-bold leading-[0.9] text-4xl sm:text-[55px] text-brand-text mb-3.5">
          Live Market<br />
          <span className="italic font-normal text-brand-green">Dashboard</span>
        </h2>
        <div className="w-10 h-0.5 bg-gradient-to-r from-brand-green to-transparent mb-10" />

        {/* ROW 1: Real-time Pressure Chart and Active Swap Desk */}
        <div id="dashboard-row-1" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-6">
          {/* Main Chart Column (takes 8 cols on desktop) */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full dashboard-chart-container">
            
            {/* Chart block */}
            <div className="bg-brand-surface border border-brand-line rounded-lg overflow-hidden flex flex-col justify-between h-full">
              <div className="px-4 py-3 border-b border-brand-line flex items-center justify-between">
                <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2">Buy vs Sell Pressure</span>
                <span className="font-mono text-[7px] tracking-wider uppercase text-brand-green flex items-center gap-1">
                  <span className="w-1 h-1 bg-brand-green rounded-full pip-glow" />
                  Live
                </span>
              </div>
              <div className="p-4 flex-1">
                <PressureChart />
              </div>
            </div>
          </div>

          {/* swap trading simulation widget (takes 4 cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col h-full min-h-[360px] dashboard-swap-container">
            <SwapSimulation
              apePriceUsd={stats.priceUsd}
              solPrice={solPrice}
              onAddNewTransaction={handleAddNewTransaction}
            />
          </div>
        </div>

        {/* ROW 2: Transaction stream, Price alerts monitoring engine, and Analytics info panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Column A: Live Transaction Feed */}
          <div className="col-span-1 flex flex-col">
            <div className="bg-brand-surface border border-brand-line rounded-lg overflow-hidden flex flex-col h-full">
              <div className="px-4 py-3 border-b border-brand-line flex items-center justify-between">
                <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2">Live Transaction Feed</span>
                <span className="font-mono text-[7px] tracking-wider uppercase text-brand-green flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-brand-green shadow-[0_0_5px_var(--green)] pip-glow" />
                  Real-time
                </span>
              </div>
              <div className="p-3 flex-1 overflow-hidden">
                <div className="max-h-[360px] overflow-y-auto space-y-2 pr-1">
                  {transactions.length === 0 ? (
                    <div className="text-center p-4 font-mono text-[8px] tracking-widest text-brand-muted2 uppercase">
                      Verifying on-chain logs...
                    </div>
                  ) : (
                    transactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between gap-3 p-2 bg-brand-bg1/40 border border-brand-line/50 rounded hover:border-brand-line transition-all"
                      >
                        <span className={`px-2 py-0.5 rounded font-mono text-[7px] tracking-wider uppercase font-semibold border ${tx.type === 'BUY' ? 'bg-brand-green/10 text-brand-green border-brand-green/20' : 'bg-brand-red/10 text-brand-red border-brand-red/15'}`}>
                          {tx.type}
                        </span>
                        <span className="font-mono text-[8px] text-brand-muted truncate max-w-[80px] sm:max-w-none">{tx.wallet}</span>
                        <span className="font-mono text-[8.5px] text-brand-text flex-1 text-center font-medium">
                          {tx.amount.toLocaleString()} APEARMY
                        </span>
                        <span className="font-mono text-[7px] text-brand-muted2 text-right">{tx.timeText}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Column B: Price Alerts Tracker & Config Node */}
          <div className="col-span-1 flex flex-col">
            <PriceAlertsCard
              priceUsd={stats.priceUsd}
              isLoading={isLoading}
              onTriggerAlert={handlePriceAlertTrigger}
            />
          </div>

          {/* Column C: Stats & Top Holder Metrics (sub-grid response: stacks on mobile/desktop, split-columns on tablet) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 flex flex-col md:grid md:grid-cols-2 lg:flex lg:flex-col gap-6">
              
              {/* Stats block */}
              <div className="bg-brand-surface border border-brand-line rounded-lg overflow-hidden shrink-0">
                <div className="px-4 py-3 border-b border-brand-line flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2">Token Statistics</span>
                  <span className="font-mono text-[7px] tracking-wider uppercase text-brand-green flex items-center gap-1">
                    <span className="w-1 h-1 bg-brand-green rounded-full pip-glow" />
                    DexScreener
                  </span>
                </div>
                <div className="p-4 text-left">
                  <div className="mb-5 border-b border-brand-line pb-4">
                    <div className="font-mono text-xl sm:text-2xl font-bold tracking-tight text-brand-green">
                      {formatValue(stats.priceUsd, true)}
                    </div>
                    <div className="font-mono text-[8px] tracking-[0.17em] uppercase text-brand-muted2 mt-0.5">
                      Current Price (USD)
                    </div>
                    <div className={`text-[10px] font-mono mt-1.5 font-semibold ${stats.priceChange24h >= 0 ? 'text-brand-green' : 'text-brand-red'}`}>
                      {stats.priceChange24h >= 0 ? `▲ +${stats.priceChange24h.toFixed(2)}%` : `▼ ${stats.priceChange24h.toFixed(2)}%`} (24H)
                    </div>
                  </div>

                  <div className="space-y-3 font-mono text-[8px] uppercase tracking-wide">
                    <div className="flex justify-between items-center py-2 border-b border-brand-muted3">
                      <span className="text-brand-muted2">Market Cap</span>
                      <span className="text-brand-text font-semibold">{formatValue(stats.marketCap)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-brand-muted3">
                      <span className="text-brand-muted2">24H Volume</span>
                      <span className="text-brand-text font-semibold">{formatValue(stats.volume24h)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-brand-muted3">
                      <span className="text-brand-muted2">Liquidity</span>
                      <span className="text-brand-green font-semibold">{formatValue(stats.liquidityUsd)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-brand-muted3">
                      <span className="text-brand-muted2">Total Supply</span>
                      <span className="text-brand-text">1,000,000,000</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-brand-muted3">
                      <span className="text-brand-muted2">Holders</span>
                      <span className="text-brand-green font-semibold">2,847</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-brand-muted2">LP Status</span>
                      <span className="text-brand-green font-bold">Locked ✓</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Top Holders block */}
              <div className="bg-brand-surface border border-brand-line rounded-lg overflow-hidden shrink-0">
                <div className="px-4 py-3 border-b border-brand-line flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2">Top Holders</span>
                  <span className="font-mono text-[7px] tracking-wider uppercase text-brand-green flex items-center gap-1">
                    <span className="w-1 h-1 bg-brand-green rounded-full pip-glow" />
                    Solana RPC
                  </span>
                </div>
                <div className="p-3 text-left">
                  <div className="space-y-2">
                    {holders.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 py-1.5 border-b border-brand-muted3 last:border-0">
                        <span className="font-mono text-[8px] text-brand-muted2 w-4">{i + 1}</span>
                        <span className="font-mono text-[8px] text-brand-muted flex-1 truncate">{h.address}</span>
                        <div className="w-10 h-0.75 bg-brand-surface3 rounded-sm overflow-hidden flex-shrink-0">
                          <div className="h-full bg-brand-green rounded-sm" style={{ width: `${(h.sharePercent / 4.82) * 100}%` }} />
                        </div>
                        <span className="font-mono text-[8px] text-brand-green text-right w-8">{h.sharePercent}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

          </div>
        </div>

        {/* Major Wallet Address breakdown */}
        <div className="mt-8">
          <div className="flex items-start justify-between flex-wrap gap-2.5 mb-4 text-left">
            <div>
              <div className="font-sans text-xs font-bold tracking-wide uppercase text-brand-text">Major Wallet Allocations</div>
              <div className="font-mono text-[8px] tracking-widest uppercase text-brand-muted2 mt-0.5">Transparent distribution · No developer backdoor mints</div>
            </div>
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-brand-line-g bg-brand-green/5 font-mono text-[7px] tracking-wider uppercase text-brand-green">
              ⚡ LP Locked & Burnt
            </span>
          </div>

          <div className="border border-brand-line rounded-lg overflow-hidden overflow-x-auto bg-brand-surface w-full">
            <table className="w-full min-w-[380px] font-mono text-left block sm:table">
              <thead className="block sm:table-header-group">
                <tr className="border-b border-brand-line bg-brand-bg block sm:table-row">
                  <th className="p-3 text-[7px] tracking-wider uppercase text-brand-muted2 font-medium block sm:table-cell w-12 sm:w-auto">Rank</th>
                  <th className="p-3 text-[7px] tracking-wider uppercase text-brand-muted2 font-medium block sm:table-cell">Wallet</th>
                  <th className="p-3 text-[7px] tracking-wider uppercase text-brand-muted2 font-medium block sm:table-cell w-[100px] sm:w-[120px]">Share (%)</th>
                  <th className="p-3 text-[7px] tracking-wider uppercase text-brand-muted2 font-medium block sm:table-cell">Segment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-muted3 block sm:table-row-group">
                {[
                  { rank: '#1', addr: 'CaT9....4zHk', share: '3.4%', seg: 'Liquidity Pool (Locked)' },
                  { rank: '#2', addr: 'HjW9....8s9F', share: '1.2%', seg: 'Ape Shield Escrow' },
                  { rank: '#3', addr: 'GhU9....32vX', share: '0.8%', seg: 'Active Dev (Vested)' },
                  { rank: '#4', addr: 'Xp7s....9vYq', share: '0.5%', seg: 'Community Multi-Sig' },
                  { rank: '#5', addr: 'Am9R....Hk4v', share: '0.4%', seg: 'Public Whale' },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-brand-surface2 transition-colors block sm:table-row">
                    <td className="p-3 text-[9px] text-brand-muted2 block sm:table-cell">{row.rank}</td>
                    <td className="p-3 block sm:table-cell">
                      <div className="flex items-center gap-1.5">
                        <span className="px-1.5 py-0.5 rounded bg-brand-blue/10 border border-brand-blue/20 text-[7px] text-brand-blue font-bold">SOL</span>
                        <span className="text-[9px] text-brand-text font-medium">{row.addr}</span>
                      </div>
                    </td>
                    <td className="p-3 text-[10px] font-bold text-brand-green block sm:table-cell">{row.share}</td>
                    <td className="p-3 text-[8px] text-brand-muted2 uppercase tracking-wide block sm:table-cell">{row.seg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Embedded Iframe */}
        <div className="mt-8 h-[420px] rounded-lg overflow-hidden border border-brand-line w-full">
          <iframe
            src="https://dexscreener.com/solana/dAodUZqYXwCxEX891zQ8xYyHCtVZNYVEHmu4wyDpump?embed=1&theme=dark&trades=1&info=0"
            className="w-full h-full border-0"
            allowFullScreen
            title="DEX Screener Live Terminal"
          />
        </div>
      </div>

      {/* Floating Price Alert Toast Container */}
      <div className="fixed bottom-20 right-5 z-[999] flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4 sm:px-0">
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes alertSlideIn {
            from { transform: translateY(1.5rem); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-alert-slide {
            animation: alertSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}} />
        {activeToasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-[#0f1524] border border-brand-green/45 bg-gradient-to-br from-[#0f1524] to-[#122333] shadow-[0_4px_24px_rgba(16,185,129,0.3)] rounded-lg p-3.5 flex gap-3 text-left animate-alert-slide relative overflow-hidden text-brand-text"
          >
            {/* Left strip decor */}
            <div className={`absolute top-0 bottom-0 left-0 w-1 bg-brand-green`} />

            {/* Alarm bell icon */}
            <div className="text-brand-green flex-shrink-0 mt-0.5 animate-bounce">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </div>

            {/* Alert content */}
            <div className="flex-1 min-w-0">
              <div className="font-sans text-[11px] font-bold text-brand-text flex justify-between items-center pr-3">
                <span className="flex items-center gap-1">
                  {toast.title}
                </span>
                <span className="font-mono text-[7px] text-brand-muted2 uppercase">ALERT</span>
              </div>
              <p className="font-mono text-[9px] text-[#e8eaf0]/95 mt-1 leading-relaxed break-words font-light">
                {toast.message}
              </p>
              <div className="flex gap-3 mt-2.5 pt-2 border-t border-brand-line/40 font-mono text-[8px] uppercase text-brand-muted2 font-semibold">
                <div>
                  Trigger price: <span className="text-brand-green">${toast.price.toFixed(8)}</span>
                </div>
              </div>
            </div>

            {/* Close */}
            <button
              onClick={() => setActiveToasts(current => current.filter(t => t.id !== toast.id))}
              className="absolute top-2 right-2 text-brand-muted hover:text-[#fff] text-xs font-semibold cursor-pointer select-none leading-none w-4 h-4 flex items-center justify-center rounded-full hover:bg-brand-muted3"
              title="Dismiss notification"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
