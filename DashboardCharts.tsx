import React, { useState } from 'react';

export function PressureChart() {
  const [timeframe, setTimeframe] = useState<'hourly' | 'daily'>('hourly');

  const buyHourly = [14, 18, 12, 24, 20, 32, 28, 26, 34, 28, 38, 30, 42, 40, 48, 44, 40, 52, 50, 46, 54, 60, 56, 64];
  const sellHourly = [9, 12, 8, 16, 14, 24, 18, 18, 26, 20, 28, 24, 30, 32, 34, 30, 32, 38, 36, 34, 40, 44, 42, 46];

  const buyDaily = [34, 42, 38, 46, 40, 54, 48, 56, 52, 60, 58, 64, 62, 70, 68, 76];
  const sellDaily = [24, 30, 26, 32, 28, 38, 32, 42, 38, 44, 42, 48, 46, 52, 48, 56];

  const buyData = timeframe === 'hourly' ? buyHourly : buyDaily;
  const sellData = timeframe === 'hourly' ? sellHourly : sellDaily;

  const maxVal = Math.max(...buyData, ...sellData);
  const padding = 20;
  const width = 500;
  const height = 150;

  // Generate SVG path for a dataset
  const getPathData = (data: number[]) => {
    return data.reduce((acc, val, index) => {
      const x = padding + (index * (width - padding * 2)) / (data.length - 1);
      const y = height - padding - (val * (height - padding * 2)) / maxVal;
      return acc + `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }, '');
  };

  const getAreaPathData = (data: number[]) => {
    const linePath = getPathData(data);
    const startX = padding;
    const endX = width - padding;
    const bottomY = height - padding;
    return `${linePath} L ${endX} ${bottomY} L ${startX} ${bottomY} Z`;
  };

  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; buy: number; sell: number; index: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPos = e.clientX - rect.left;
    const index = Math.round(((xPos - padding) * (buyData.length - 1)) / (rect.width - padding * 2));
    
    if (index >= 0 && index < buyData.length) {
      const x = padding + (index * (width - padding * 2)) / (buyData.length - 1);
      const yBuy = height - padding - (buyData[index] * (height - padding * 2)) / maxVal;
      const ySell = height - padding - (sellData[index] * (height - padding * 2)) / maxVal;

      setHoveredPoint({
        x,
        y: Math.min(yBuy, ySell),
        buy: buyData[index],
        sell: sellData[index],
        index,
      });
    }
  };

  const handleTimeframeChange = (val: 'hourly' | 'daily') => {
    setTimeframe(val);
    setHoveredPoint(null);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between">
      {/* Timeframe selector header row */}
      <div className="flex items-center justify-between gap-3 mb-4 border-b border-brand-line/40 pb-2.5">
        <div className="flex items-center gap-1.5 font-mono text-[7px] tracking-[0.25em] text-brand-muted2 uppercase">
          <span className="w-1.5 h-1.5 bg-brand-green/70 rounded-full animate-ping" />
          {timeframe === 'hourly' ? '24H Hourly Interval' : '16D Daily Interval'}
        </div>
        <div className="flex bg-brand-bg1/90 border border-brand-line/60 p-0.5 rounded-md shadow-inner">
          <button
            onClick={() => handleTimeframeChange('hourly')}
            className={`px-2.5 py-1 rounded text-[8px] font-mono font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              timeframe === 'hourly'
                ? 'bg-brand-green/10 text-brand-green border border-brand-green/25 font-bold shadow-sm'
                : 'text-brand-muted hover:text-brand-text border border-transparent'
            }`}
          >
            Hourly
          </button>
          <button
            onClick={() => handleTimeframeChange('daily')}
            className={`px-2.5 py-1 rounded text-[8px] font-mono font-medium uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              timeframe === 'daily'
                ? 'bg-brand-green/10 text-brand-green border border-brand-green/25 font-bold shadow-sm'
                : 'text-brand-muted hover:text-brand-text border border-transparent'
            }`}
          >
            Daily
          </button>
        </div>
      </div>

      <div className="relative flex-1 w-full min-h-[140px]" onMouseLeave={() => setHoveredPoint(null)}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full select-none"
          onMouseMove={handleMouseMove}
        >
          <defs>
            <linearGradient id="gradientBuy" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="gradientSell" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#dc2626" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
            const y = padding + r * (height - padding * 2);
            return (
              <line
                key={i}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="rgba(232, 234, 240, 0.04)"
                strokeWidth="1"
              />
            );
          })}

          {/* Fill Areas */}
          <path d={getAreaPathData(buyData)} fill="url(#gradientBuy)" />
          <path d={getAreaPathData(sellData)} fill="url(#gradientSell)" />

          {/* Lines */}
          <path
            d={getPathData(buyData)}
            fill="none"
            stroke="#10b981"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={getPathData(sellData)}
            fill="none"
            stroke="#dc2626"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover highlight line */}
          {hoveredPoint && (
            <line
              x1={hoveredPoint.x}
              y1={padding}
              x2={hoveredPoint.x}
              y2={height - padding}
              stroke="rgba(16, 185, 129, 0.3)"
              strokeDasharray="3,3"
              strokeWidth="1"
            />
          )}

          {/* Dots on hover */}
          {hoveredPoint && (
            <>
              <circle
                cx={hoveredPoint.x}
                cy={height - padding - (hoveredPoint.buy * (height - padding * 2)) / maxVal}
                r="4"
                fill="#10b981"
                stroke="#fff"
                strokeWidth="1"
              />
              <circle
                cx={hoveredPoint.x}
                cy={height - padding - (hoveredPoint.sell * (height - padding * 2)) / maxVal}
                r="4"
                fill="#dc2626"
                stroke="#fff"
                strokeWidth="1"
              />
            </>
          )}
        </svg>

        {/* Floating tooltip */}
        {hoveredPoint && (
          <div
            className="absolute z-10 p-2 text-[10px] font-mono rounded bg-[#101620] border border-brand-line-g text-[#e8eaf0]"
            style={{
              left: `${(hoveredPoint.x / width) * 100}%`,
              transform: 'translateX(-50%)',
              bottom: '100%',
              pointerEvents: 'none',
            }}
          >
            <div className="font-bold border-b border-brand-line pb-1 mb-1 text-center">
              {timeframe === 'hourly' ? `Hour ${hoveredPoint.index}h` : `Day ${hoveredPoint.index + 1}`}
            </div>
            <div className="text-brand-green flex items-center gap-1">🟢 Buy Volume: {hoveredPoint.buy}%</div>
            <div className="text-brand-red flex items-center gap-1">🔴 Sell Volume: {hoveredPoint.sell}%</div>
          </div>
        )}
      </div>

      <div className="flex gap-4 justify-center text-[10px] font-mono mt-2 pt-2 border-t border-brand-line">
        <div className="flex items-center gap-1.5 text-brand-muted">
          <span className="w-2.5 h-1 rounded-sm bg-brand-green"></span>
          Buy Volume (average)
        </div>
        <div className="flex items-center gap-1.5 text-brand-muted">
          <span className="w-2.5 h-1 rounded-sm bg-brand-red"></span>
          Sell Volume (average)
        </div>
      </div>
    </div>
  );
}

export function DonutChart() {
  const slices = [
    { label: 'Liquidity Pool', value: 85, color: '#10b981' },
    { label: 'Conservation Fund', value: 10, color: '#dc2626' },
    { label: 'Marketing', value: 5, color: '#d97706' },
  ];

  const total = slices.reduce((acc, curr) => acc + curr.value, 0);
  const size = 180;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;

  const [activeSlice, setActiveSlice] = useState<typeof slices[0] | null>(null);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative w-[180px] h-[180px]">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full transform -rotate-90">
          {slices.map((slice, index) => {
            const strokeDashoffset = circumference - (slice.value / total) * circumference;
            const currentStrokeOffset = currentOffset;
            currentOffset += (slice.value / total) * circumference;

            return (
              <circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                strokeDashoffset={currentStrokeOffset}
                className="transition-all duration-300 cursor-pointer hover:opacity-85"
                onMouseEnter={() => setActiveSlice(slice)}
                onMouseLeave={() => setActiveSlice(null)}
              />
            );
          })}
        </svg>

        {/* Center label inside Donut */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-mono text-2xl font-bold tracking-tight">
            {activeSlice ? `${activeSlice.value}%` : '1B'}
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest text-brand-muted2 mt-1">
            {activeSlice ? activeSlice.label : 'Total Supply'}
          </span>
        </div>
      </div>
    </div>
  );
}
