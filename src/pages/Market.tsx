import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MarketAsset } from '../types';
import { TrendingUp, TrendingDown, RefreshCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function Market() {
  const [marketData, setMarketData] = useState<MarketAsset[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMarketData = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/market-data');
      setMarketData(res.data);
    } catch (error) {
      console.error("Error fetching market data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketData();
    const interval = setInterval(fetchMarketData, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-12 bg-[#f9f9f9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Market Insights</h1>
            <p className="text-gray-500">Real-time simulated market indicators and trends.</p>
          </div>
          <button 
            onClick={fetchMarketData}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <RefreshCcw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketData.map((asset, i) => {
            const isPositive = asset.change.startsWith('+');
            return (
              <motion.div
                key={asset.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center"
              >
                <div>
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">{asset.name}</div>
                  <div className="text-2xl font-bold font-mono">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                </div>
                <div className={`flex items-center gap-1 font-bold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                  {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {asset.change}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6">Market Analysis</h3>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-6 pb-6 border-b border-gray-50 last:border-0">
                <div className="w-24 h-24 bg-gray-100 rounded-xl flex-shrink-0" />
                <div>
                  <div className="text-xs font-mono text-gray-400 mb-1">ANALYSIS • 2 HOURS AGO</div>
                  <h4 className="text-lg font-bold mb-2 hover:underline cursor-pointer">Global markets show resilience amid shifting interest rate expectations</h4>
                  <p className="text-gray-500 text-sm line-clamp-2">
                    Investors are closely monitoring the latest economic data as central banks hint at potential policy adjustments in the coming quarters...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
