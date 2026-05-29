export interface MarketStats {
  priceUsd: number;
  priceChange24h: number;
  marketCap: number;
  volume24h: number;
  liquidityUsd: number;
  holdersCount: number;
}

export interface HolderInfo {
  rank: number;
  address: string;
  sharePercent: number;
}

export interface TransactionItem {
  id: string;
  type: 'BUY' | 'SELL';
  wallet: string;
  amount: number;
  timeText: string;
  timestamp: Date;
}
