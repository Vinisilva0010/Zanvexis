"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Calculator, AlertCircle } from 'lucide-react';

export const LtvCalculator = () => {
  // Valores padrão de um SaaS saudável
  const [arpu, setArpu] = useState(49); // Preço Mensal
  const [churn, setChurn] = useState(5);  // % de Cancelamento
  const [cac, setCac] = useState(150);    // Custo para atrair o cliente

  const [metrics, setMetrics] = useState({ ltv: 0, ratio: 0, breakEven: 0 });
  const [chartData, setChartData] = useState<any[]>([]);

  // CORREÇÃO: Usamos useCallback para memorizar a função e o ESLint não reclamar
  const calculateEconomics = useCallback(() => {
    // 1. Cálculos Base
    const lifetimeValue = arpu / (churn / 100 || 1); // Evita divisão por zero
    const ltvCacRatio = lifetimeValue / (cac || 1);
    const breakEvenMonth = Math.ceil(cac / (arpu || 1));

    setMetrics({
      ltv: Math.round(lifetimeValue),
      ratio: Number(ltvCacRatio.toFixed(1)),
      breakEven: breakEvenMonth
    });

    // 2. Gerar Gráfico (Projeção de 12 meses)
    const data = [];
    for (let month = 0; month <= 12; month++) {
      data.push({
        name: `Mês ${month}`,
        Revenue: month * arpu, // Receita acumulada
        Cost: cac,             // Custo inicial (fixo)
      });
    }
    setChartData(data);
  }, [arpu, churn, cac]); // Dependências da função

  // Recalcula sempre que mudar um input
  useEffect(() => {
    calculateEconomics();
  }, [calculateEconomics]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
      <div className="flex items-center gap-2 mb-6 border-b border-gray-800 pb-4">
        <Calculator className="w-6 h-6 text-pink-500" />
        <h3 className="text-xl font-bold text-white">SaaS Unit Economics (LTV/CAC)</h3>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
          <label className="text-xs text-gray-500 block mb-2">ARPU (Preço Mensal $)</label>
          <input 
            type="number" 
            value={arpu} 
            onChange={(e) => setArpu(Number(e.target.value))}
            className="w-full bg-transparent text-2xl font-bold text-white outline-none border-b border-gray-700 focus:border-pink-500 transition-colors"
          />
        </div>
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
          <label className="text-xs text-gray-500 block mb-2">CAC (Custo Aquisição $)</label>
          <input 
            type="number" 
            value={cac} 
            onChange={(e) => setCac(Number(e.target.value))}
            className="w-full bg-transparent text-2xl font-bold text-white outline-none border-b border-gray-700 focus:border-pink-500 transition-colors"
          />
        </div>
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
          <label className="text-xs text-gray-500 block mb-2">Churn Rate (% Mensal)</label>
          <input 
            type="number" 
            value={churn} 
            onChange={(e) => setChurn(Number(e.target.value))}
            className="w-full bg-transparent text-2xl font-bold text-white outline-none border-b border-gray-700 focus:border-pink-500 transition-colors"
          />
        </div>
      </div>

      {/* Cards de Resultado */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center p-3 rounded bg-gray-900 border border-gray-800">
          <p className="text-gray-500 text-xs uppercase">LTV (Lifetime Value)</p>
          <p className="text-xl font-bold text-emerald-400">${metrics.ltv}</p>
        </div>
        <div className="text-center p-3 rounded bg-gray-900 border border-gray-800">
          <p className="text-gray-500 text-xs uppercase">Break-Even Point</p>
          <p className="text-xl font-bold text-yellow-400">{metrics.breakEven} Meses</p>
        </div>
        <div className={`text-center p-3 rounded bg-gray-900 border ${metrics.ratio >= 3 ? 'border-emerald-900' : 'border-red-900'}`}>
          <p className="text-gray-500 text-xs uppercase">Saúde (Ratio)</p>
          <p className={`text-xl font-bold ${metrics.ratio >= 3 ? 'text-emerald-400' : 'text-red-400'}`}>
            {metrics.ratio}:1
          </p>
        </div>
      </div>

      {/* Gráfico */}
      <div className="w-full bg-gray-900/30 rounded-lg p-4 border border-gray-800">
        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
              <XAxis dataKey="name" stroke="#555" tick={{fontSize: 12}} />
              <YAxis stroke="#555" tick={{fontSize: 12}} tickFormatter={(val) => `$${val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }}
                formatter={(value: number) => [`$${value}`, "Valor"]}
              />
              <ReferenceLine x={`Mês ${metrics.breakEven}`} stroke="yellow" strokeDasharray="3 3" label={{ position: 'top', value: 'ROI', fill: 'yellow', fontSize: 10 }} />
              <Line type="monotone" dataKey="Revenue" stroke="#10b981" strokeWidth={3} dot={false} name="Receita Acumulada" />
              <Line type="monotone" dataKey="Cost" stroke="#ec4899" strokeWidth={2} dot={false} name="Custo CAC" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center gap-2 mt-4 text-xs text-gray-500 justify-center">
          <AlertCircle className="w-3 h-3" />
          <span>O ponto onde a linha verde cruza a rosa é quando você começa a lucrar.</span>
        </div>
      </div>
    </div>
  );
};