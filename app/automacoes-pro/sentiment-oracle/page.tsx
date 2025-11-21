'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, TrendingDown, Minus, Loader2, Search, BarChart3 } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function OraclePage() {
  // --- SEGURANÇA ---
  const { isLoaded, isSignedIn, user } = useUser();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      if (!isSignedIn) {
        router.push('/sign-in');
      } else {
        const email = user?.primaryEmailAddress?.emailAddress;
        if (email === 'vns.pontual77@gmail.com' || true) {
          setIsAuthorized(true);
        }
      }
    }
  }, [isLoaded, isSignedIn, user, router]);

  // --- LÓGICA ---
  const [newsText, setNewsText] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  if (!isLoaded || !isAuthorized) return <div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="w-8 h-8 text-blue-500 animate-spin"/></div>;

  const handleAnalyze = async () => {
    if (!newsText) return;
    setLoading(true);
    setAnalysis(null);

    try {
      const res = await fetch('/api/ai/sentiment-oracle', {
        method: 'POST',
        body: JSON.stringify({ newsText }),
      });
      const data = await res.json();
      if (data.label) setAnalysis(data);
    } catch (error) {
      alert('Erro na análise. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Função para cor baseada no sentimento
  const getColor = (score: number) => {
    if (score > 20) return 'text-green-500 border-green-500';
    if (score < -20) return 'text-red-500 border-red-500';
    return 'text-yellow-500 border-yellow-500';
  };

  const getBgColor = (score: number) => {
    if (score > 20) return 'bg-green-500';
    if (score < -20) return 'bg-red-500';
    return 'bg-yellow-500';
  };

  return (
    <div className="min-h-screen bg-[#020408] text-white p-6 pb-32 font-mono pt-28">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <header className="mb-10 flex items-center gap-4">
          <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
            <Activity className="w-8 h-8 text-blue-400" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
              Market <span className="text-blue-500">Oracle</span>
            </h1>
            <p className="text-gray-500 text-xs uppercase tracking-widest">
              AI Sentiment Analysis Engine
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* INPUT (Esquerda) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gray-900/50 border border-gray-800 p-6 rounded-xl">
              <label className="block text-xs font-bold text-blue-400 mb-3 uppercase tracking-wider">
                Input Data (News / Tweet / Headline)
              </label>
              <textarea 
                className="w-full bg-black border border-gray-700 rounded-lg p-4 text-sm focus:border-blue-500 outline-none transition-all min-h-[150px] resize-none text-gray-300"
                placeholder="Paste financial news here..."
                value={newsText}
                onChange={e => setNewsText(e.target.value)}
              />
              
              <button
                onClick={handleAnalyze}
                disabled={loading || !newsText}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-900/20 uppercase tracking-widest"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Processing Data...</>
                ) : (
                  <><Search className="w-5 h-5" /> Analyze Sentiment</>
                )}
              </button>
            </div>

            {/* Tips */}
            <div className="bg-gray-900/30 p-4 rounded-lg border border-gray-800 text-xs text-gray-500">
              <p className="mb-2 font-bold uppercase">Pro Tip:</p>
              <p>Paste headlines from Bloomberg, CoinDesk, or Elon Musks tweets to predict market movements.</p>
            </div>
          </div>

          {/* OUTPUT (Direita) */}
          <div className="lg:col-span-7">
            {!analysis && !loading && (
              <div className="h-full border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-600 p-12 min-h-[400px]">
                <BarChart3 className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-mono text-sm uppercase">System Standby</p>
              </div>
            )}

            {loading && (
              <div className="h-full bg-gray-900/20 border border-gray-800 rounded-xl p-8 flex flex-col items-center justify-center space-y-4 animate-pulse min-h-[400px]">
                <div className="w-24 h-24 rounded-full border-4 border-gray-800 border-t-blue-500 animate-spin"></div>
                <p className="text-blue-500 font-mono text-xs uppercase animate-pulse">Running Neural Network...</p>
              </div>
            )}

            {analysis && (
              <div className="space-y-6">
                
                {/* O VELOCÍMETRO DE SENTIMENTO */}
                <div className={`bg-gray-900/50 border ${getColor(analysis.score)} border-opacity-30 p-8 rounded-xl text-center relative overflow-hidden`}>
                  <div className={`absolute top-0 left-0 w-full h-1 ${getBgColor(analysis.score)}`}></div>
                  
                  <h2 className="text-gray-400 text-xs uppercase tracking-widest mb-4">Market Sentiment Score</h2>
                  
                  <div className="flex justify-center items-baseline gap-2">
                    <span className={`text-6xl font-black ${getColor(analysis.score)}`}>
                      {analysis.score > 0 ? '+' : ''}{analysis.score}
                    </span>
                    <span className="text-gray-500 font-bold">/ 100</span>
                  </div>

                  <div className={`mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-opacity-10 ${getBgColor(analysis.score)} ${getColor(analysis.score)}`}>
                    {analysis.label === 'BULLISH' && <TrendingUp className="w-5 h-5" />}
                    {analysis.label === 'BEARISH' && <TrendingDown className="w-5 h-5" />}
                    {analysis.label === 'NEUTRAL' && <Minus className="w-5 h-5" />}
                    <span className="font-bold uppercase tracking-wider">{analysis.label}</span>
                  </div>
                </div>

                {/* ANÁLISE DETALHADA */}
                <div className="bg-gray-900/30 border border-gray-800 p-6 rounded-xl">
                  <h3 className="text-blue-400 font-bold uppercase text-xs mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4" /> AI Reasoning
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6 text-sm border-l-2 border-blue-500/30 pl-4">
                    {analysis.reasoning}
                  </p>

                  <h3 className="text-gray-500 font-bold uppercase text-xs mb-3">Key Takeaways</h3>
                  <div className="space-y-2">
                    {analysis.key_points.map((point: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-gray-400">
                        <span className="text-blue-500 font-bold">›</span>
                        {point}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-right text-[10px] text-gray-600 font-mono uppercase">
                  Impact Level: <span className="text-white">{analysis.impact_level}</span>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}