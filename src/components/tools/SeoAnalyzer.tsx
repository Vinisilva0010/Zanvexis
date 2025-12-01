"use client";

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Search, BarChart3, Eraser } from 'lucide-react';

export const SeoAnalyzer = () => {
  const [text, setText] = useState('');
  const [chartData, setChartData] = useState<any[]>([]);

  const analyzeText = () => {
    if (!text) return;

    // 1. Limpeza do texto
    const cleanText = text.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
    const words = cleanText.split(/\s+/);

    // 2. Stop Words (Palavras ignoradas)
    const stopWords = [
      'the', 'and', 'is', 'in', 'to', 'of', 'a', 'for', 'on', 'with', 'as', 'at', 'this', 'that', 'it', 'from', 'or', 'by',
      'de', 'do', 'da', 'e', 'que', 'o', 'a', 'em', 'um', 'para', 'com', 'não', 'uma', 'os', 'no', 'se', 'na', 'por', 'mais', 'as', 'dos', 'como', 'são', 'foi'
    ];

    // 3. Contagem
    const frequency: Record<string, number> = {};

    words.forEach(word => {
      if (word.length > 2 && !stopWords.includes(word)) {
        frequency[word] = (frequency[word] || 0) + 1;
      }
    });

    // 4. Ordenação (Top 10)
    const data = Object.keys(frequency)
      .map(key => ({ name: key, count: frequency[key] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    setChartData(data);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0a0a0a] border border-gray-800 rounded-xl p-6 shadow-2xl">
      <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-2">
          <Search className="w-6 h-6 text-emerald-400" />
          <h3 className="text-xl font-bold text-white">SEO Content Scanner</h3>
        </div>
        <button onClick={() => {setText(''); setChartData([])}} className="text-xs text-gray-500 hover:text-white flex items-center gap-1">
          <Eraser className="w-3 h-3" /> Clear
        </button>
      </div>

      <div className="mb-6 relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Cole seu texto aqui para extrair as palavras-chave..."
          className="w-full h-32 bg-gray-900 border border-gray-700 text-gray-300 rounded-lg p-4 text-sm focus:border-emerald-500 outline-none resize-none font-mono"
        />
        <div className="absolute bottom-4 right-4 text-xs text-gray-600">
          {text.length} chars
        </div>
      </div>

      <button 
        onClick={analyzeText}
        disabled={!text}
        className="w-full mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
      >
        <BarChart3 className="w-4 h-4" /> Analyze Keyword Density
      </button>

      {/* Gráfico Blindado */}
      {chartData.length > 0 ? (
        <div className="w-full bg-gray-900/30 rounded-lg p-4 border border-gray-800">
          <div style={{ width: '100%', height: 400 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={chartData} 
                layout="vertical" 
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#666" fontSize={12} />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  stroke="#fff" 
                  width={100} 
                  tick={{fontSize: 14, fill: '#e2e8f0'}} 
                />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} 
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={20}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#10b981' : '#475569'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-xs text-gray-500 mt-4">
            *Top 10 palavras mais frequentes.
          </p>
        </div>
      ) : (
        <div className="h-[100px] flex items-center justify-center text-gray-600 border border-dashed border-gray-800 rounded-lg">
          Aguardando texto...
        </div>
      )}
    </div>
  );
};