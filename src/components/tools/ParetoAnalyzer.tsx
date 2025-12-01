"use client";

import React, { useState, useCallback } from 'react';
import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart4, Plus, Trash2, Zap } from 'lucide-react';

export const ParetoAnalyzer = () => {
  // Estado inicial com dados de exemplo (Produtos vs Vendas)
  const [items, setItems] = useState([
    { name: 'Product A', value: 5000 },
    { name: 'Product B', value: 1200 },
    { name: 'Product C', value: 800 },
    { name: 'Product D', value: 400 },
    { name: 'Product E', value: 100 },
  ]);
  
  const [chartData, setChartData] = useState<any[]>([]);
  const [newItem, setNewItem] = useState({ name: '', value: '' });

  // Função para remover item
  const removeItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  // Função para adicionar item
  const addItem = () => {
    if (newItem.name && newItem.value) {
      setItems([...items, { name: newItem.name, value: Number(newItem.value) }]);
      setNewItem({ name: '', value: '' });
    }
  };

  // Lógica de Pareto (O "Cérebro" da ferramenta)
  const runAnalysis = useCallback(() => {
    // 1. Ordenar do maior para o menor
    const sortedItems = [...items].sort((a, b) => b.value - a.value);

    // 2. Calcular o Total
    const total = sortedItems.reduce((acc, curr) => acc + curr.value, 0);

    // 3. Calcular Acumulado
    let cumulative = 0;
    const data = sortedItems.map((item) => {
      cumulative += item.value;
      return {
        name: item.name,
        value: item.value, // Barra
        cumulative: Math.round((cumulative / total) * 100) // Linha (%)
      };
    });

    setChartData(data);
  }, [items]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
      <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-2">
          <BarChart4 className="w-6 h-6 text-orange-500" />
          <h3 className="text-xl font-bold text-white">80/20 Pareto Optimizer</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Lado Esquerdo: Lista de Input */}
        <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
          <h4 className="text-gray-400 text-sm mb-4 uppercase font-bold">Data Input</h4>
          
          <div className="space-y-2 max-h-[200px] overflow-y-auto mb-4 pr-2 scrollbar-thin scrollbar-thumb-gray-700">
            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center bg-gray-900 p-2 rounded border border-gray-800">
                <span className="text-sm text-white">{item.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-cyan-400 font-mono">{item.value}</span>
                  <button onClick={() => removeItem(idx)} className="text-gray-600 hover:text-red-500">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Item Name" 
              value={newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
              className="w-1/2 bg-black border border-gray-700 rounded p-2 text-xs text-white outline-none focus:border-orange-500"
            />
            <input 
              type="number" 
              placeholder="Value" 
              value={newItem.value}
              onChange={(e) => setNewItem({...newItem, value: e.target.value})}
              className="w-1/4 bg-black border border-gray-700 rounded p-2 text-xs text-white outline-none focus:border-orange-500"
            />
            <button 
              onClick={addItem}
              className="w-1/4 bg-gray-800 hover:bg-gray-700 text-white rounded flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Lado Direito: Ação */}
        <div className="flex flex-col justify-center items-center text-center">
          <p className="text-gray-400 text-sm mb-6">
            Identify the vital 20% of inputs that generate 80% of your results. Optimize your resources instantly.
          </p>
          <button 
            onClick={runAnalysis}
            className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-900/20 active:scale-95"
          >
            <Zap className="w-5 h-5" /> Analyze Efficiency
          </button>
        </div>
      </div>

      {/* Gráfico Composto */}
      {chartData.length > 0 && (
        <div className="w-full bg-gray-900/30 rounded-lg p-4 border border-gray-800 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div style={{ width: '100%', height: 350 }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={12} />
                <YAxis yAxisId="left" stroke="#555" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="#orange" fontSize={12} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }}
                />
                <Bar yAxisId="left" dataKey="value" barSize={40} fill="#f97316" radius={[4, 4, 0, 0]} name="Volume" />
                <Line yAxisId="right" type="monotone" dataKey="cumulative" stroke="#22d3ee" strokeWidth={2} dot={true} name="Cumulative %" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 text-center">
             <p className="text-xs text-gray-400">
               <span className="text-orange-500 font-bold">Orange Bars:</span> Absolute Value | <span className="text-cyan-400 font-bold">Blue Line:</span> Cumulative Impact
             </p>
             <p className="text-sm text-white mt-2">
               Top items contributing to 80% impact: <span className="text-orange-400 font-bold">{chartData.filter(i => i.cumulative <= 80).map(i => i.name).join(', ') || chartData[0]?.name}</span>
             </p>
          </div>
        </div>
      )}
    </div>
  );
};