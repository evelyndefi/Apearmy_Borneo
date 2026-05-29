import React, { useState, useEffect } from 'react';

interface PriceAlert {
  id: string;
  targetPrice: number;
  direction: 'ABOVE' | 'BELOW';
  isActive: boolean;
  isTriggered: boolean;
  createdAt: string;
}

interface AlertLog {
  id: string;
  targetPrice: number;
  triggeredAt: string;
  triggerPrice: number;
  direction: 'ABOVE' | 'BELOW';
}

interface PriceAlertsCardProps {
  priceUsd: number;
  isLoading: boolean;
  onTriggerAlert: (
    title: string,
    message: string,
    price: number,
    targetPrice: number,
    direction: 'ABOVE' | 'BELOW'
  ) => void;
}

export function PriceAlertsCard({ priceUsd, isLoading, onTriggerAlert }: PriceAlertsCardProps) {
  const [alerts, setAlerts] = useState<PriceAlert[]>(() => {
    try {
      const saved = localStorage.getItem('apearmy_price_alerts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [alertLogs, setAlertLogs] = useState<AlertLog[]>(() => {
    try {
      const saved = localStorage.getItem('apearmy_alert_logs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [inputVal, setInputVal] = useState('');
  const [direction, setDirection] = useState<'ABOVE' | 'BELOW'>('ABOVE');
  const [prevPrice, setPrevPrice] = useState<number | null>(null);

  // Auto-seed one active alert slightly above on first-ever load so that user can see trigger soon
  useEffect(() => {
    if (priceUsd > 0) {
      const isSeeded = localStorage.getItem('ape_alerts_seeded_v1');
      if (!isSeeded && alerts.length === 0) {
        // Seed an alert 0.25% above current price so it triggers during the natural 6s updates
        const seedPrice = parseFloat((priceUsd * 1.0025).toFixed(8));
        const seedAlert: PriceAlert = {
          id: `seed-${Date.now()}`,
          targetPrice: seedPrice,
          direction: 'ABOVE',
          isActive: true,
          isTriggered: false,
          createdAt: new Date().toISOString()
        };
        setAlerts([seedAlert]);
        localStorage.setItem('ape_alerts_seeded_v1', 'true');
      }
    }
  }, [priceUsd, alerts.length]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('apearmy_price_alerts', JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem('apearmy_alert_logs', JSON.stringify(alertLogs));
  }, [alertLogs]);

  // Monitor price changes
  useEffect(() => {
    if (isLoading || !priceUsd) return;

    if (prevPrice !== null && prevPrice !== priceUsd) {
      setAlerts(currAlerts => {
        let updated = false;
        const nextAlerts = currAlerts.map(alert => {
          if (!alert.isActive || alert.isTriggered) return alert;

          let didExceed = false;
          if (alert.direction === 'ABOVE' && priceUsd >= alert.targetPrice) {
            didExceed = true;
          } else if (alert.direction === 'BELOW' && priceUsd <= alert.targetPrice) {
            didExceed = true;
          }

          if (didExceed) {
            updated = true;
            const directionText = alert.direction === 'ABOVE' ? 'risen above ▲' : 'dropped below ▼';
            const fTarget = alert.targetPrice < 0.0001 ? alert.targetPrice.toFixed(8) : alert.targetPrice.toFixed(6);
            
            // Fire the global toast alert notification
            onTriggerAlert(
              '🚨 Price Alert Triggered!',
              `$APEARMY trade price has ${directionText} your target threshold of $${fTarget}`,
              priceUsd,
              alert.targetPrice,
              alert.direction
            );

            // Log this alert trigger event
            const newLog: AlertLog = {
              id: `log-${Date.now()}-${Math.random()}`,
              targetPrice: alert.targetPrice,
              triggeredAt: new Date().toISOString(),
              triggerPrice: priceUsd,
              direction: alert.direction,
            };
            setAlertLogs(prevLogs => [newLog, ...prevLogs].slice(0, 15));

            return { ...alert, isActive: false, isTriggered: true };
          }
          return alert;
        });

        return updated ? nextAlerts : currAlerts;
      });
    }

    setPrevPrice(priceUsd);
  }, [priceUsd, isLoading, prevPrice, onTriggerAlert]);

  const handleQuickPercent = (pct: number) => {
    if (!priceUsd) return;
    const computed = priceUsd * (1 + pct / 100);
    setInputVal(computed.toFixed(8));
    setDirection(pct >= 0 ? 'ABOVE' : 'BELOW');
  };

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedTarget = parseFloat(inputVal);
    if (isNaN(parsedTarget) || parsedTarget <= 0) {
      alert('Please enter a valid forward price threshold');
      return;
    }

    // Auto classify direction relative to current price if user hasn't explicitly customized
    const initialDir = direction;

    const newAlert: PriceAlert = {
      id: `alert-${Date.now()}-${Math.random()}`,
      targetPrice: parsedTarget,
      direction: initialDir,
      isActive: true,
      isTriggered: false,
      createdAt: new Date().toISOString(),
    };

    setAlerts(prev => [newAlert, ...prev]);
    setInputVal('');
  };

  const handleDelete = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleToggleActive = (id: string) => {
    setAlerts(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          isActive: !a.isActive,
          isTriggered: !a.isActive ? false : a.isTriggered
        };
      }
      return a;
    }));
  };

  const clearLogs = () => {
    setAlertLogs([]);
  };

  return (
    <div className="bg-brand-surface border border-brand-line rounded-lg overflow-hidden shrink-0 flex flex-col justify-between text-left">
      <div className="px-4 py-3 border-b border-brand-line flex items-center justify-between">
        <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-brand-muted2">Price Alerts Engine</span>
        <span className="font-mono text-[7px] tracking-wider uppercase text-brand-green flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-brand-green rounded-full animate-pulse" />
          Alert Monitor
        </span>
      </div>

      <div className="p-4 space-y-3">
        {/* Form elements */}
        <form onSubmit={handleAddAlert} className="space-y-2.5">
          <div className="flex justify-between items-center text-left">
            <span className="font-mono text-[8px] text-brand-muted uppercase tracking-wider font-bold">New Target Price</span>
            <span className="font-mono text-[7.5px] text-brand-muted2 font-semibold">
              Current: ${priceUsd ? priceUsd.toFixed(8) : '0.00000000'}
            </span>
          </div>

          {/* Preset Fill percentages */}
          <div className="grid grid-cols-6 gap-1">
            {[
              { label: '+1%', pct: 1 },
              { label: '+3%', pct: 3 },
              { label: '+5%', pct: 5 },
              { label: '-1%', pct: -1 },
              { label: '-3%', pct: -3 },
              { label: '-5%', pct: -5 }
            ].map(p => (
              <button
                key={p.label}
                type="button"
                onClick={() => handleQuickPercent(p.pct)}
                className="py-1 rounded bg-brand-bg1/60 hover:bg-brand-green/10 hover:text-brand-green border border-brand-line/60 font-mono text-[7px] font-semibold tracking-wider transition-colors cursor-pointer text-center"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Trigger Condition Direction Slider */}
          <div className="grid grid-cols-2 gap-1 px-1 py-1 bg-brand-bg1/80 border border-brand-line rounded-md">
            <button
              type="button"
              onClick={() => setDirection('ABOVE')}
              className={`py-1 rounded text-[8px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                direction === 'ABOVE'
                  ? 'bg-brand-green/10 text-brand-green border border-brand-green/20'
                  : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              Above (▲)
            </button>
            <button
              type="button"
              onClick={() => setDirection('BELOW')}
              className={`py-1 rounded text-[8px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                direction === 'BELOW'
                  ? 'bg-brand-red/10 text-brand-red border border-brand-red/20'
                  : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              Below (▼)
            </button>
          </div>

          {/* Numeric Entry Row */}
          <div className="flex gap-2">
            <div className="flex-1 bg-brand-bg1 border border-brand-line/75 rounded-md px-3 py-1.5 focus-within:border-brand-green/45 transition-all flex items-center">
              <span className="font-mono text-xs text-brand-muted mr-1">$</span>
              <input
                type="number"
                step="0.00000001"
                min="0.00000001"
                value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                placeholder={priceUsd ? priceUsd.toFixed(8) : "0.00002540"}
                className="bg-transparent border-0 font-mono text-xs font-semibold text-brand-text outline-none focus:ring-0 p-0 w-full"
                required
              />
            </div>
            <button
              type="submit"
              className="px-4 bg-brand-green hover:bg-brand-green2 text-brand-bg1 rounded-md font-sans text-[8.5px] font-extrabold tracking-wider uppercase transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              Create
            </button>
          </div>
        </form>

        {/* List of active tracking rules */}
        <div className="pt-2.5 border-t border-brand-line/50">
          <div className="font-mono text-[8.5px] text-brand-muted uppercase tracking-wider mb-2 font-bold flex justify-between items-center">
            <span>Tracking Alerts</span>
            <span className="text-brand-muted2 text-[7.5px]">Slots: {alerts.length}</span>
          </div>

          <div className="space-y-1.5 max-h-[145px] overflow-y-auto pr-1">
            {alerts.length === 0 ? (
              <div className="text-center py-4 font-mono text-[7.5px] text-brand-muted3 uppercase tracking-wider">
                No alert entries. Create one above!
              </div>
            ) : (
              alerts.map(a => (
                <div key={a.id} className="flex items-center justify-between gap-1.5 p-1.5 bg-brand-bg1/40 border border-brand-line/40 rounded hover:border-brand-line/80 transition-all">
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    <span className={`w-1.5 h-1.5 rounded-full ${a.isActive ? 'bg-brand-green animate-pulse' : 'bg-brand-muted2'}`} />
                    <span className={`font-mono text-[7px] font-bold ${a.direction === 'ABOVE' ? 'text-brand-green' : 'text-brand-red'}`}>
                      {a.direction === 'ABOVE' ? 'ABOVE' : 'BELOW'}
                    </span>
                    <span className="font-mono text-[8px] text-brand-text font-bold truncate">
                      ${a.targetPrice < 0.0001 ? a.targetPrice.toFixed(8) : a.targetPrice.toFixed(6)}
                    </span>
                    {a.isTriggered && (
                      <span className="font-mono text-[6px] tracking-wider bg-brand-green/10 text-brand-green border border-brand-green/20 px-1 py-0.2 rounded uppercase select-none">
                        Hit ✓
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Active State Toggle Switcher */}
                    <button
                      type="button"
                      onClick={() => handleToggleActive(a.id)}
                      className={`px-1.5 py-0.5 rounded font-mono text-[6.5px] font-bold uppercase transition-all border cursor-pointer ${
                        a.isActive
                          ? 'bg-brand-green/10 text-brand-green border-brand-green/20 hover:bg-brand-green/15'
                          : 'bg-brand-surface border-brand-line text-brand-muted hover:text-brand-text'
                      }`}
                      title={a.isActive ? 'Deactivate alert' : 'Activate alert'}
                    >
                      {a.isActive ? 'Active' : 'Muted'}
                    </button>
                    {/* Delete Item */}
                    <button
                      type="button"
                      onClick={() => handleDelete(a.id)}
                      className="p-1 hover:text-brand-red text-brand-muted transition-colors cursor-pointer"
                      title="Delete target rule"
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Trigger log metrics */}
        {alertLogs.length > 0 && (
          <div className="pt-2.5 border-t border-brand-line/50">
            <div className="flex justify-between items-center mb-1.5">
              <span className="font-mono text-[8px] text-brand-muted uppercase tracking-wider font-bold">Trigger Feed Log</span>
              <button
                type="button"
                onClick={clearLogs}
                className="font-mono text-[6.5px] text-brand-muted2 hover:text-brand-text uppercase cursor-pointer"
              >
                Clear History
              </button>
            </div>
            <div className="space-y-1 max-h-[110px] overflow-y-auto pr-1">
              {alertLogs.map(l => {
                const triggerTime = new Date(l.triggeredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                return (
                  <div key={l.id} className="flex justify-between items-center text-[7px] font-mono p-1 bg-brand-bg1/20 border border-brand-line/30 rounded">
                    <div className="flex items-center gap-1">
                      <span className="text-brand-green font-bold text-[6px]">ON-CHAIN</span>
                      <span className="text-brand-muted2">{triggerTime}</span>
                      <span className={l.direction === 'ABOVE' ? 'text-brand-green' : 'text-brand-red'}>
                        {l.direction === 'ABOVE' ? '▲' : '▼'}
                      </span>
                      <span className="text-brand-text">tgt: ${l.targetPrice.toFixed(8)}</span>
                    </div>
                    <span className="text-brand-muted font-semibold">Hit: ${l.triggerPrice.toFixed(8)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
