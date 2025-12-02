"use client";

import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BrainCircuit, Play, RotateCcw, AlertTriangle } from 'lucide-react';

export const RevenuePredictor = () => {
  const [inputs, setInputs] = useState({ m1: 10000, m2: 12000, m3: 11500, m4: 14000, m5: 15500, m6: 18000 });
  const [chartData, setChartData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const calculatePrediction = () => {
    setError(null);
    try {
      const rawY = [inputs.m1, inputs.m2, inputs.m3, inputs.m4, inputs.m5, inputs.m6];
      const y = rawY.map(val => Number(val) || 0);
      const x = [1, 2, 3, 4, 5, 6];

      if (y.every(val => val === 0)) {
        setError("Preencha valores válidos.");
        return;
      }

      const n = y.length;
      const sumX = x.reduce((a, b) => a + b, 0);
      const sumY = y.reduce((a, b) => a + b, 0);
      const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
      const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0);

      const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
      const intercept = (sumY - slope * sumX) / n;

      const newData: any[] = [];

      for (let i = 0; i < 6; i++) {
        newData.push({ name: `Mês ${i+1}`, Actual: y[i], Forecast: null });
      }

      newData[5].Forecast = y[5];

      for (let i = 6; i < 9; i++) {
        const predictedVal = slope * (i + 1) + intercept;
        newData.push({ 
          name: `Futuro ${i-5}`, 
          Actual: null, 
          Forecast: Math.max(0, Math.round(predictedVal)) 
        });
      }

      setChartData(newData);

    } catch (err) {
      console.error(err);
      setError("Erro ao calcular.");
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
      <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold text-white">AI Revenue Forecaster</h3>
        </div>
        <button onClick={() => {setChartData([]); setError(null);}} className="text-xs text-gray-500 hover:text-white flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
        {Object.keys(inputs).map((key, index) => (
          <div key={key}>
            <label className="text-[10px] uppercase tracking-wider text-gray-500 block mb-1">Mês {index + 1} ($)</label>
            <input 
              type="number"
              value={inputs[key as keyof typeof inputs]}
              onChange={(e) => setInputs({...inputs, [key]: Number(e.target.value)})}
              className="w-full bg-gray-900 border border-gray-700 text-cyan-400 font-mono rounded p-2 text-sm focus:border-cyan-500 outline-none transition-colors"
            />
          </div>
        ))}
      </div>

      <button 
        onClick={calculatePrediction}
        className="w-full mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-cyan-900/20 active:scale-95"
      >
        <Play className="w-4 h-4" /> Run Predictive AI Model
      </button>

      {error && (
        <div className="mb-4 p-3 bg-red-900/20 border border-red-800 rounded text-red-400 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" /> {error}
        </div>
      )}

      {/* AQUI ESTÁ A CORREÇÃO: Removemos animate-in e forçamos altura fixa com style */}
      {chartData.length > 0 ? (
        <div className="w-full bg-gray-900/30 rounded-lg p-4 border border-gray-800">
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" tick={{fontSize: 12}} />
                <YAxis stroke="#555" tick={{fontSize: 12}} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', borderColor: '#333', color: '#fff' }} 
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="Actual" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorActual)" strokeWidth={2} />
                <Area type="monotone" dataKey="Forecast" stroke="#22d3ee" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" strokeWidth={2} connectNulls={true} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="h-[200px] flex items-center justify-center text-gray-600 border border-dashed border-gray-800 rounded-lg">
          Waiting for input...
        </div>
      )}
    </div>
  );
};