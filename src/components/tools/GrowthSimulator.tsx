"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Coins, TrendingUp, PiggyBank } from 'lucide-react';

export const GrowthSimulator = () => {
  const [initial, setInitial] = useState(10000); // Capital Inicial
  const [monthly, setMonthly] = useState(2000);  // Aporte Mensal
  const [rate, setRate] = useState(10);          // Taxa Anual (%)
  const [years, setYears] = useState(10);        // Tempo

  const [result, setResult] = useState({ total: 0, interest: 0, invested: 0 });
  const [chartData, setChartData] = useState<any[]>([]);

  const calculateGrowth = useCallback(() => {
    const data = [];
    let currentTotal = initial;
    let totalInvested = initial;
    const monthlyRate = rate / 100 / 12;
    const totalMonths = years * 12;

    for (let i = 1; i <= totalMonths; i++) {
      // Juros Compostos: (Montante + Aporte) * Taxa
      currentTotal = (currentTotal + monthly) * (1 + monthlyRate);
      totalInvested += monthly;

      // Adiciona ponto no gráfico a cada ano (para não ficar pesado)
      if (i % 12 === 0) {
        data.push({
          name: `Ano ${i / 12}`,
          Invested: Math.round(totalInvested),
          Total: Math.round(currentTotal),
          Interest: Math.round(currentTotal - totalInvested)
        });
      }
    }

    setResult({
      total: Math.round(currentTotal),
      invested: Math.round(totalInvested),
      interest: Math.round(currentTotal - totalInvested)
    });

    setChartData(data);
  }, [initial, monthly, rate, years]);

  useEffect(() => {
    calculateGrowth();
  }, [calculateGrowth]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
      <div className="flex items-center gap-2 mb-6 border-b border-gray-800 pb-4">
        <Coins className="w-6 h-6 text-yellow-500" />
        <h3 className="text-xl font-bold text-white">Capital Growth AI Engine</h3>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div>
          <label className="text-xs text-gray-500 block mb-1">Initial Capital ($)</label>
          <input 
            type="number" value={initial} onChange={(e) => setInitial(Number(e.target.value))}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded p-2 focus:border-yellow-500 outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Monthly Add ($)</label>
          <input 
            type="number" value={monthly} onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded p-2 focus:border-yellow-500 outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">APY Rate (%)</label>
          <input 
            type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded p-2 focus:border-yellow-500 outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Time (Years)</label>
          <input 
            type="number" value={years} onChange={(e) => setYears(Number(e.target.value))}
            className="w-full bg-gray-900 border border-gray-700 text-white rounded p-2 focus:border-yellow-500 outline-none"
          />
        </div>
      </div>

      {/* Big Numbers */}
      <div className="grid grid-cols-3 gap-4 mb-8">
         <div className="bg-gray-900/50 p-4 rounded border border-gray-800 text-center">
            <p className="text-xs text-gray-500 uppercase">Total Invested</p>
            <p className="text-lg font-bold text-gray-300">${result.invested.toLocaleString()}</p>
         </div>
         <div className="bg-gray-900/50 p-4 rounded border border-gray-800 text-center">
            <p className="text-xs text-gray-500 uppercase">Profit (Interest)</p>
            <p className="text-lg font-bold text-green-400">+$ {result.interest.toLocaleString()}</p>
         </div>
         <div className="bg-yellow-900/20 p-4 rounded border border-yellow-700/50 text-center">
            <p className="text-xs text-yellow-500 uppercase font-bold">Final Wealth</p>
            <p className="text-2xl font-bold text-yellow-400">${result.total.toLocaleString()}</p>
         </div>
      </div>

      {/* Gráfico de Área */}
      <div className="w-full bg-gray-900/30 rounded-lg p-4 border border-gray-800">
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#eab308" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#374151" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#374151" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#555" fontSize={12} />
              <YAxis stroke="#555" fontSize={12} tickFormatter={(val) => `$${val/1000}k`} />
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, "Valor"]}
              />
              <Area type="monotone" dataKey="Total" stroke="#eab308" fillOpacity={1} fill="url(#colorTotal)" name="Total Wealth" />
              <Area type="monotone" dataKey="Invested" stroke="#4b5563" fillOpacity={1} fill="url(#colorInvested)" name="Cash Invested" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center text-xs text-gray-500">
          <p>Exponential growth visualization powered by Zanvexis Financial Engine.</p>
        </div>
      </div>
    </div>
  );
};