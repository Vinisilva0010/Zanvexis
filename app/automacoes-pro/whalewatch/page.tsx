'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, TrendingUp, Activity, ArrowRight, ShieldAlert, Lock } from 'lucide-react';

// Tipos de transação simulada
type Transaction = {
  id: string;
  coin: 'BTC' | 'ETH' | 'SOL' | 'USDT';
  amount: number;
  valueUsd: number;
  from: string;
  to: string;
  type: 'panic' | 'buy' | 'move';
};

// CORREÇÃO 1: Movi a lista para FORA do componente. 
// Assim ela é estática e o useEffect não reclama mais.
const destinations = ['Binance', 'Coinbase', 'Cold Wallet', 'Unknown Whale', 'Kraken', 'Gemini'];

export default function WhaleWatchPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totalVolume, setTotalVolume] = useState(145000000); 
  
  // Gerador de Nomes de Carteira
  const randomWallet = () => `0x${Math.random().toString(16).substr(2, 4)}...${Math.random().toString(16).substr(2, 4)}`;
  
  useEffect(() => {
    const interval = setInterval(() => {
      const isBitcoin = Math.random() > 0.5;
      const coin = isBitcoin ? 'BTC' : (Math.random() > 0.5 ? 'ETH' : 'USDT');
      
      let amount = 0;
      let valueUsd = 0;
      
      if (coin === 'BTC') {
        amount = Math.floor(Math.random() * 500) + 10; 
        valueUsd = amount * 65000; 
      } else if (coin === 'ETH') {
        amount = Math.floor(Math.random() * 5000) + 100;
        valueUsd = amount * 3500;
      } else {
        amount = Math.floor(Math.random() * 10000000) + 1000000;
        valueUsd = amount;
      }

      const newTx: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        coin,
        amount,
        valueUsd,
        from: Math.random() > 0.7 ? 'Unknown Whale' : randomWallet(),
        // Agora ele usa a variável destinations que está lá fora (sem erro)
        to: destinations[Math.floor(Math.random() * destinations.length)],
        type: valueUsd > 10000000 ? 'panic' : (Math.random() > 0.5 ? 'buy' : 'move')
      };

      setTransactions(prev => [newTx, ...prev].slice(0, 7));
      setTotalVolume(prev => prev + valueUsd);

    }, 2500); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-11 font-mono selection:bg-green-500 selection:text-black pb-32">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-gray-800 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Activity className="text-green-500 animate-pulse" />
              <h1 className="text-3xl font-black tracking-tighter text-white">WHALE<span className="text-green-500">WATCH</span></h1>
            </div>
            <p className="text-gray-500 text-xs uppercase tracking-widest mt-1">Live Institutional Money Flow</p>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            <div className="text-right">
              <p className="text-gray-500 text-xs uppercase">24h Volume</p>
              <p className="text-green-400 font-bold text-xl">
                ${(totalVolume / 1000000).toFixed(2)}M
              </p>
            </div>
            <div className="text-right hidden md:block">
              <p className="text-gray-500 text-xs uppercase">Active Whales</p>
              <p className="text-blue-400 font-bold text-xl">142</p>
            </div>
          </div>
        </header>

        {/* RADAR VISUAL */}
        <div className="relative h-[300px] md:h-[400px] bg-gray-900/30 border border-gray-800 rounded-2xl mb-8 overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          
          <div className="relative z-10">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="opacity-50"
            >
              <Globe className="w-48 h-48 text-green-900" strokeWidth={0.5} />
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
            </div>
          </div>

          <AnimatePresence>
            {transactions.map((tx) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  scale: [0.5, 1.5],
                  x: (Math.random() - 0.5) * 400, 
                  y: (Math.random() - 0.5) * 200
                }}
                transition={{ duration: 2 }}
                className={`absolute w-3 h-3 rounded-full ${tx.coin === 'BTC' ? 'bg-orange-500' : 'bg-blue-500'} blur-sm z-20`}
              />
            ))}
          </AnimatePresence>

          <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1 bg-green-900/20 border border-green-500/30 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-500 text-xs font-bold">SYSTEM ONLINE</span>
          </div>
        </div>

        {/* FEED */}
        <div className="bg-black border border-gray-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-gray-800 bg-gray-900/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-300 flex items-center gap-2">
              <Lock className="w-4 h-4 text-gray-500" /> Recent Large Transfers
            </h3>
            <span className="text-xs text-gray-500 animate-pulse">● Live Updates</span>
          </div>
          
          <div className="divide-y divide-gray-800">
            <AnimatePresence initial={false}>
              {transactions.map((tx) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -20, height: 0 }}
                  animate={{ opacity: 1, x: 0, height: 'auto' }}
                  className="p-4 flex flex-col md:flex-row justify-between items-center gap-4 hover:bg-gray-900/30 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-[200px]">
                    <div className={`p-3 rounded-lg ${tx.coin === 'BTC' ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'}`}>
                      {tx.coin === 'BTC' ? '₿' : (tx.coin === 'ETH' ? 'Ξ' : '$')}
                    </div>
                    <div>
                      <div className="font-bold text-white text-lg">
                        {tx.amount.toLocaleString()} {tx.coin}
                      </div>
                      <div className="text-xs text-gray-500">
                        ${tx.valueUsd.toLocaleString()} USD
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm font-mono text-gray-400">
                    <span className="truncate max-w-[100px]">{tx.from}</span>
                    <ArrowRight className="w-4 h-4 text-gray-600" />
                    <span className={`font-bold ${tx.to === 'Binance' || tx.to === 'Coinbase' ? 'text-yellow-500' : 'text-white'}`}>
                      {tx.to}
                    </span>
                  </div>

                  <div className="min-w-[140px] text-right">
                    {tx.valueUsd > 5000000 ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-xs font-bold uppercase">
                        <ShieldAlert className="w-3 h-3" /> Whale Alert
                      </span>
                    ) : (
                      <span className="text-xs text-gray-600">Normal Transfer</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>

      {/* --- BARRA DE VENDAS --- */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-3xl bg-gray-900/95 backdrop-blur-md border border-green-500/30 p-4 rounded-xl shadow-[0_0_30px_rgba(34,197,94,0.1)] flex flex-col md:flex-row items-center justify-between gap-4 z-50"
      >
        <div className="flex items-center gap-3">
          <div className="bg-green-900/30 p-2 rounded-lg border border-green-500/20">
            <TrendingUp className="text-green-400 w-5 h-5" />
          </div>
          <div>
            {/* CORREÇÃO 2: Usei &apos; no lugar de ' em Don't */}
            <h4 className="font-bold text-white text-sm">Don&apos;t Just Watch. Trade Smarter.</h4>
            <p className="text-xs text-gray-400">Get Premium Analytics & AI Predictions with Zanvexis.</p>
          </div>
        </div>

        <a 
          href="https://www.zanvexis.com/planos" 
          target="_blank"
          className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded-lg text-xs uppercase tracking-widest transition-all shadow-lg shadow-green-500/20"
        >
          Join Premium
        </a>
      </motion.div>

    </div>
  );
}