'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Copy, Share2, Zap, Terminal } from 'lucide-react';

export default function HookMasterPage() {
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('TikTok');
  const [vibe, setVibe] = useState('Controversial');
  const [hooks, setHooks] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const generateHooks = async () => {
    if (!topic) return;
    setLoading(true);
    setHooks([]);

    try {
      const res = await fetch('/api/ai/generate-hooks', {
        method: 'POST',
        body: JSON.stringify({ topic, platform, vibe }),
      });
      const data = await res.json();
      if (data.hooks) setHooks(data.hooks);
    } catch (error) {
      alert('Erro ao conectar com a IA. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Hook copied!');
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 pb-32 font-sans selection:bg-pink-500 selection:text-black">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-pink-500/10 rounded-full mb-4 border border-pink-500/30">
            <Zap className="w-6 h-6 text-pink-500 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            HOOKMASTER AI
          </h1>
          <p className="text-gray-400 mt-4 text-lg font-mono uppercase tracking-widest">
            VIRAL SCRIPT GENERATOR <span className="text-pink-500">//</span> V.2.0
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* CONTROLES (ESQUERDA) */}
          <div className="bg-gray-900/50 border border-gray-800 p-8 rounded-2xl backdrop-blur-sm h-fit">
            <div className="space-y-6">
              
              {/* Input Tópico */}
              <div>
                <label className="block text-xs font-mono text-pink-400 mb-2 uppercase">Topic / Niche</label>
                <input 
                  type="text" 
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ex: Bitcoin, Weight Loss, AI Tools..."
                  className="w-full bg-black border border-gray-700 rounded-lg p-4 text-lg focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all placeholder-gray-600"
                />
              </div>

              {/* Select Platform */}
              <div>
                <label className="block text-xs font-mono text-purple-400 mb-2 uppercase">Platform</label>
                <div className="grid grid-cols-3 gap-2">
                  {['TikTok', 'Twitter', 'LinkedIn'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPlatform(p)}
                      className={`p-3 rounded-lg text-sm font-bold transition-all ${
                        platform === p 
                        ? 'bg-purple-600 text-white border-purple-400' 
                        : 'bg-gray-800 text-gray-400 border border-transparent hover:border-purple-500/50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Select Vibe */}
              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-2 uppercase">Vibe Strategy</label>
                <select 
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white outline-none focus:border-cyan-500"
                >
                  <option value="Controversial">🔥 Controversial (High Comments)</option>
                  <option value="Educational">🧠 Educational (High Saves)</option>
                  <option value="Funny">😂 Funny (High Shares)</option>
                  <option value="Storytelling">📖 Storytelling (High Retention)</option>
                </select>
              </div>

              {/* Botão Gerar */}
              <button
                onClick={generateHooks}
                disabled={loading || !topic}
                className="w-full group relative overflow-hidden bg-white text-black font-black uppercase tracking-wider py-4 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {loading ? 'HACKING ALGORITHM...' : 'GENERATE VIRAL HOOKS'}
                  {!loading && <Sparkles className="w-5 h-5 text-pink-600" />}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </div>

          {/* RESULTADOS (DIREITA) */}
          <div className="space-y-4">
            {hooks.length === 0 && !loading && (
              <div className="h-full flex flex-col items-center justify-center text-gray-600 border-2 border-dashed border-gray-800 rounded-2xl p-12">
                <Terminal className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-center font-mono text-sm">
                  WAITING FOR INPUT...<br/>
                  SYSTEM READY.
                </p>
              </div>
            )}

            {loading && (
              <div className="space-y-4 animate-pulse">
                 {[1,2,3,4,5].map(i => (
                   <div key={i} className="h-20 bg-gray-900 rounded-xl border border-gray-800" />
                 ))}
              </div>
            )}

            {hooks.map((hook, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-gray-900/80 border border-gray-700 hover:border-pink-500/50 p-5 rounded-xl transition-all hover:bg-black hover:shadow-[0_0_20px_rgba(236,72,153,0.15)]"
              >
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-1/2 bg-pink-500 transition-all duration-300 rounded-full" />
                
                <p className="text-lg font-medium leading-relaxed pr-8 text-gray-200 group-hover:text-white">
                  "{hook}"
                </p>
                
                <button 
                  onClick={() => copyToClipboard(hook)}
                  className="absolute top-4 right-4 p-2 text-gray-500 hover:text-pink-400 transition-colors"
                  title="Copy"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>

        </div>

         {/* --- BARRA DE CHAMARIZ (CTA) --- */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-3xl bg-gray-900/90 backdrop-blur-md border border-pink-500/50 p-4 rounded-xl shadow-[0_0_20px_rgba(236,72,153,0.3)] flex flex-col md:flex-row items-center justify-between gap-4 z-50"
      >
        <div className="flex items-center gap-3">
          <div className="bg-pink-600 p-2 rounded-lg">
            <Zap className="text-white w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Want the Full AI Suite?</h4>
            <p className="text-xs text-gray-400">Generate complete scripts, images & more with Premium.</p>
          </div>
        </div>

        <a 
          href="https://www.zanvexis.com/planos" 
          target="_blank"
          className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold py-2 px-6 rounded-lg text-sm whitespace-nowrap transition-all shadow-lg hover:shadow-pink-500/25"
        >
          Unlock Zanvexis Premium
        </a>
      </motion.div>

      </div>
    </div>
  );
}