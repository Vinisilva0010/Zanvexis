'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Skull, ThumbsUp, AlertTriangle, Zap } from 'lucide-react';

export default function IdeaRoasterPage() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleRoast = async () => {
    if (!idea) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/roast-idea', {
        method: 'POST',
        body: JSON.stringify({ idea }),
      });
      const data = await res.json();
      if (data.roasts) setResult(data);
    } catch (error) {
      alert('A IA pegou leve hoje (Erro de conexão). Tente de novo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0505] text-white p-6 pb-32 font-sans selection:bg-red-600 selection:text-white">
      <div className="max-w-4xl mx-auto">
        
        {/* Header em Chamas */}
        <header className="mb-12 text-center">
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center justify-center p-4 bg-red-500/10 rounded-full mb-6 border border-red-500/30"
          >
            <Flame className="w-8 h-8 text-red-500" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase">
            Idea <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">Roaster</span>
          </h1>
          
          {/* CORREÇÃO 1: As barras // agora estão protegidas entre chaves */}
          <p className="text-gray-400 mt-4 text-lg font-mono uppercase tracking-widest">
            WILL YOUR STARTUP SURVIVE? <span className="text-red-500">{'//'}</span> AI INVESTOR
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8">
          
          {/* INPUT (Onde digita a ideia) */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <div className="relative bg-gray-900 p-8 rounded-xl border border-gray-800">
              
              {/* CORREÇÃO 2: 'Don't' virou 'Don&apos;t' */}
              <label className="block text-xs font-mono text-red-400 mb-3 uppercase font-bold">
                Pitch your idea (Don&apos;t be shy)
              </label>
              
              <textarea 
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="Ex: Uber but for walking cats..."
                className="w-full bg-black border border-gray-700 rounded-lg p-4 text-xl focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none transition-all placeholder-gray-600 min-h-[120px]"
              />
              
              <button
                onClick={handleRoast}
                disabled={loading || !idea}
                className="w-full mt-4 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-black uppercase tracking-wider py-5 rounded-lg transition-all shadow-lg shadow-red-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
              >
                {loading ? (
                  <>🔥 ROASTING...</>
                ) : (
                  <>
                    <Skull className="w-6 h-6" /> ROAST MY STARTUP
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RESULTADOS (O Ataque) */}
          <AnimatePresence>
            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Título da Seção */}
                <div className="flex items-center gap-2 text-red-500 font-mono text-sm uppercase font-bold">
                  <AlertTriangle className="w-4 h-4" /> Analysis Complete
                </div>

                {/* Os 3 Pontos Negativos (Cards de Fogo) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {result.roasts.map((roast: string, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                      className="bg-red-950/30 border border-red-900/50 p-6 rounded-xl hover:border-red-500/50 transition-colors"
                    >
                      <div className="text-red-500 text-4xl font-black mb-4 opacity-20">0{i+1}</div>
                      
                      {/* CORREÇÃO 3: Aspas duplas viraram &quot; */}
                      <p className="text-gray-200 font-medium leading-relaxed">
                        &quot;{roast}&quot;
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* O Ponto Positivo (Redenção) */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="bg-gray-900/80 border border-green-900/50 p-6 rounded-xl relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-900/20 p-3 rounded-full">
                      <ThumbsUp className="w-6 h-6 text-green-500" />
                    </div>
                    <div>
                      <h4 className="text-green-400 font-mono text-xs uppercase mb-2 font-bold">The Only Hope</h4>
                      <p className="text-gray-300 italic">
                        {result.redemption}
                      </p>
                    </div>
                  </div>
                </motion.div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* --- BARRA DE CHAMARIZ (CTA) --- */}
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[95%] max-w-3xl bg-gray-900/90 backdrop-blur-md border border-orange-500/50 p-4 rounded-xl shadow-[0_0_20px_rgba(249,115,22,0.3)] flex flex-col md:flex-row items-center justify-between gap-4 z-50"
        >
          <div className="flex items-center gap-3">
            <div className="bg-orange-600 p-2 rounded-lg">
              <Zap className="text-white w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-white text-sm">Build a Bulletproof Business</h4>
              <p className="text-xs text-gray-400">Get real tools to fix these problems with Zanvexis Premium.</p>
            </div>
          </div>

          <a 
            href="https://www.zanvexis.com/planos" 
            target="_blank"
            className="bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-400 hover:to-orange-500 text-white font-bold py-2 px-6 rounded-lg text-sm whitespace-nowrap transition-all shadow-lg hover:shadow-orange-500/25"
          >
            Get Premium Access
          </a>
        </motion.div>

      </div>
    </div>
  );
}