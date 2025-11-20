'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, TrendingUp, Activity, Rocket } from 'lucide-react';

export default function SaasEmpireSimulator() {
  // Estados (Inputs do Usuário)
  const [price, setPrice] = useState(29);
  const [users, setUsers] = useState(100);
  const [growth, setGrowth] = useState(10); // % ao mês
  const [churn, setChurn] = useState(5);    // % ao mês

  // Cálculos (Matemática do Dinheiro)
  const mrr = price * users;
  const arr = mrr * 12;
  const valuation = arr * 5; // Valuation típico de SaaS (5x receita)
  
  // Projeção para 12 meses
  const projection = Array.from({ length: 12 }, (_, i) => {
    const months = i + 1;
    const netGrowth = (growth - churn) / 100;
    const futureUsers = users * Math.pow(1 + netGrowth, months);
    return futureUsers * price;
  });

  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans selection:bg-cyan-500 selection:text-black pb-32">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Estilo Cyberpunk */}
        <header className="mb-12 text-center border-b border-gray-800 pb-8">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
            EMPIRE BUILDER
          </h1>
          <p className="text-gray-400 mt-4 text-xl font-mono uppercase">
            SaaS REVENUE SIMULATOR <span className="text-cyan-500">//</span> ZANVEXIS SYSTEM
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* COLUNA DA ESQUERDA: CONTROLES */}
          <div className="lg:col-span-1 space-y-8 bg-gray-900/50 p-8 rounded-2xl border border-gray-800 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
              <Activity className="text-cyan-400" />
              <h2 className="text-2xl font-bold">Parameters</h2>
            </div>

            {/* Input: Preço */}
            <div className="space-y-2">
              <label className="flex justify-between text-sm font-mono text-gray-400">
                <span>SUBSCRIPTION PRICE (ARPU)</span>
                <span className="text-cyan-400">${price}</span>
              </label>
              <input 
                type="range" min="5" max="500" value={price} 
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400"
              />
            </div>

            {/* Input: Usuários Iniciais */}
            <div className="space-y-2">
              <label className="flex justify-between text-sm font-mono text-gray-400">
                <span>STARTING USERS</span>
                <span className="text-purple-400">{users}</span>
              </label>
              <input 
                type="range" min="10" max="5000" step="10" value={users} 
                onChange={(e) => setUsers(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400"
              />
            </div>

            {/* Input: Crescimento Mensal */}
            <div className="space-y-2">
              <label className="flex justify-between text-sm font-mono text-gray-400">
                <span>MONTHLY GROWTH (%)</span>
                <span className="text-green-400">+{growth}%</span>
              </label>
              <input 
                type="range" min="0" max="50" value={growth} 
                onChange={(e) => setGrowth(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400"
              />
            </div>

            {/* Input: Churn (Cancelamento) */}
            <div className="space-y-2">
              <label className="flex justify-between text-sm font-mono text-gray-400">
                <span>CHURN RATE (%)</span>
                <span className="text-red-400">-{churn}%</span>
              </label>
              <input 
                type="range" min="0" max="20" step="0.5" value={churn} 
                onChange={(e) => setChurn(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-red-500 hover:accent-red-400"
              />
              <p className="text-xs text-gray-500 mt-1">The silent startup killer.</p>
            </div>
          </div>

          {/* COLUNA DA DIREITA: RESULTADOS VISUAIS */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Cards de Métricas Principais */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ResultCard 
                title="MONTHLY MRR" 
                value={mrr} 
                color="text-cyan-400" 
                icon={<DollarSign className="w-5 h-5"/>} 
              />
              <ResultCard 
                title="ANNUAL ARR" 
                value={arr} 
                color="text-purple-400" 
                icon={<TrendingUp className="w-5 h-5"/>} 
              />
              <ResultCard 
                title="EST. VALUATION" 
                value={valuation} 
                color="text-pink-400" 
                icon={<Rocket className="w-5 h-5"/>} 
                highlight
              />
            </div>

            {/* Gráfico Visual (Barras CSS Puro) */}
            <div className="bg-gray-900/80 p-8 rounded-2xl border border-gray-800 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-600"></div>
              <h3 className="text-xl font-bold mb-6 font-mono text-gray-300">12-MONTH PROJECTION</h3>
              
              <div className="flex items-end justify-between h-64 gap-2 w-full">
                {projection.map((val, i) => {
                  const maxVal = projection[11] || 1;
                  const heightPercent = (val / maxVal) * 100;
                  
                  return (
                    <div key={i} className="relative w-full h-full flex flex-col items-center justify-end group">
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-xs p-2 rounded border border-gray-700 whitespace-nowrap z-10 pointer-events-none">
                        Month {i+1}: ${val.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </div>
                      {/* Barra */}
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${heightPercent}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                        className="w-full bg-gradient-to-t from-cyan-900 to-cyan-400 rounded-t-sm opacity-80 hover:opacity-100 hover:from-purple-600 hover:to-cyan-400 transition-all cursor-pointer shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                      />
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-4 flex justify-between text-xs text-gray-500 font-mono border-t border-gray-800 pt-2">
                <span>TODAY</span>
                <span>IN 1 YEAR</span>
              </div>
            </div>

            {/* Mensagem de Impacto */}
            <div className="text-center p-6 bg-gradient-to-r from-gray-900 to-black rounded-xl border border-gray-800">
              <p className="text-gray-400 text-sm mb-2">EXIT POTENTIAL</p>
              <p className="text-3xl font-black text-white">
                If you sell today: <span className="text-green-500">${valuation.toLocaleString('en-US')}</span>
              </p>
              <p className="text-xs text-gray-600 mt-2 italic">Based on standard 5x ARR tech multiple.</p>
            </div>

          </div>
        </div>
      </div>

      {/* --- CTA BANNER (CHAMARIZ) --- */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-3xl bg-gray-900/90 backdrop-blur-md border border-purple-500/50 p-4 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.3)] flex flex-col md:flex-row items-center justify-between gap-4 z-50"
      >
        <div className="flex items-center gap-3">
          <div className="bg-purple-600 p-2 rounded-lg">
            <Rocket className="text-white w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Turn Simulation into Reality</h4>
            <p className="text-xs text-gray-400">Get access to 30+ Premium Tools for just $10/mo.</p>
          </div>
        </div>

        <a 
          href="https://www.zanvexis.com/planos" 
          target="_blank"
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-2 px-6 rounded-lg text-sm whitespace-nowrap transition-all shadow-lg hover:shadow-cyan-500/25"
        >
          Join Zanvexis Premium
        </a>
      </motion.div>
    </div>
  );
}

// Componente Auxiliar para os Cards
function ResultCard({ title, value, color, icon, highlight = false }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`p-6 rounded-xl border ${highlight ? 'bg-gray-900 border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.2)]' : 'bg-gray-900/50 border-gray-800'} flex flex-col justify-between`}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-mono text-gray-500">{title}</span>
        <div className={`${color} opacity-80`}>{icon}</div>
      </div>
      <div className={`text-2xl lg:text-3xl font-black ${color}`}>
        ${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}
      </div>
    </motion.div>
  )
}