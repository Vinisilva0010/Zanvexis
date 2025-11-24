'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Loader2, Twitter, Linkedin, Video, Mail, Sparkles, Layers, Lock } from 'lucide-react';
// 1. Importamos os Hooks do Clerk e Navegação
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function OmniEnginePage() {
  // 2. Hooks de Segurança
  const { isLoaded, isSignedIn, user } = useUser();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  // Estados da Aplicação
  const [input, setInput] = useState('');
  const [tone, setTone] = useState('Professional');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'twitter' | 'linkedin' | 'tiktok' | 'email'>('twitter');

  // --- LÓGICA DO GUARDA-COSTAS ---
  useEffect(() => {
    if (isLoaded) {
      if (!isSignedIn) {
        // Se não estiver logado, manda pro login
        router.push('/sign-in');
      } else {
        // Se estiver logado, verifica se é ADMIN ou PREMIUM
        // (Aqui estou usando seu e-mail para garantir acesso total)
        const email = user?.primaryEmailAddress?.emailAddress;
        const isAdmin = email === 'vns.pontual77@gmail.com';
        
        // TODO: Aqui você pode adicionar a lógica "user.publicMetadata.isPremium" se tiver configurado
        // Por enquanto, vamos liberar para Admin e bloquear o resto (ou liberar para todos logados, você decide)
        
        if (isAdmin) {
          setIsAuthorized(true);
        } else {
          // Se for usuário comum tentando acessar link direto:
          // Opção A: Bloquear (Descomente a linha abaixo para bloquear quem não é você)
          // router.push('/planos'); 
          
          // Opção B: Liberar por enquanto (já que é logado)
          setIsAuthorized(true); 
        }
      }
    }
  }, [isLoaded, isSignedIn, user, router]);

  // Se ainda está carregando a segurança, mostra tela preta
  if (!isLoaded || !isAuthorized) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
      </div>
    );
  }

  // --- AQUI COMEÇA O APP (SÓ CHEGA AQUI SE PASSAR PELO GUARDA) ---

  const handleGenerate = async () => {
    if (!input) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/omni-engine', {
        method: 'POST',
        body: JSON.stringify({ content: input, tone }),
      });
      const data = await res.json();
      if (data.twitter_thread) setResult(data);
    } catch (error) {
      alert('Erro na geração. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copiado!');
  };

  const renderContent = () => {
    if (!result) return null;

    switch (activeTab) {
      case 'twitter':
        return (
          <div className="space-y-4">
            {result.twitter_thread.map((tweet: string, i: number) => (
              <div key={i} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 hover:border-blue-500/50 transition-colors relative group">
                <div className="absolute -left-3 top-4 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</div>
                <p className="text-gray-200 pl-4">{tweet}</p>
                <button onClick={() => copyToClipboard(tweet)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-blue-400">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        );
      case 'linkedin':
        return (
          <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700 relative group whitespace-pre-wrap">
            <p className="text-gray-200 leading-relaxed">{result.linkedin_post}</p>
            <button onClick={() => copyToClipboard(result.linkedin_post)} className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 p-2 rounded text-white">
              <Copy className="w-4 h-4" /> Copy Post
            </button>
          </div>
        );
      case 'tiktok':
        return (
          <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700 relative group whitespace-pre-wrap font-mono text-sm">
             <div className="text-pink-500 mb-4 text-xs uppercase tracking-widest font-bold">Video Script</div>
            <p className="text-gray-300 leading-relaxed">{result.tiktok_script}</p>
            <button onClick={() => copyToClipboard(result.tiktok_script)} className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-pink-600 p-2 rounded text-white">
              <Copy className="w-4 h-4" /> Copy Script
            </button>
          </div>
        );
      case 'email':
        return (
           <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700 relative group whitespace-pre-wrap">
            <div className="text-yellow-500 mb-4 text-xs uppercase tracking-widest font-bold">Newsletter Draft</div>
            <p className="text-gray-200 leading-relaxed">{result.newsletter_email}</p>
            <button onClick={() => copyToClipboard(result.newsletter_email)} className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-yellow-600 p-2 rounded text-white">
              <Copy className="w-4 h-4" /> Copy Email
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white p-12 pb-32 font-sans selection:bg-indigo-500 selection:text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              OMNI-CONTENT <span className="text-indigo-500">ENGINE</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm md:text-base max-w-2xl">
            Turn one idea into a multi-platform content strategy instantly. The ultimate tool for premium creators.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* INPUT (Esquerda) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
              <label className="block text-xs font-mono text-indigo-400 mb-3 uppercase font-bold">
                Source Material (Idea/Text/Url)
              </label>
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Paste your rough idea, a YouTube transcript, or a news snippet here..."
                className="w-full bg-black border border-gray-700 rounded-lg p-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all placeholder-gray-600 min-h-[200px] resize-none"
              />
              
              <div className="mt-4">
                <label className="block text-xs font-mono text-gray-500 mb-2 uppercase">Tone of Voice</label>
                <select 
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-lg p-3 text-sm outline-none"
                >
                  <option value="Professional">👔 Professional (LinkedIn)</option>
                  <option value="Viral">⚡ Viral / Hype (Twitter)</option>
                  <option value="Casual">😊 Casual & Friendly</option>
                  <option value="Authority">🎓 Expert / Authority</option>
                </select>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading || !input}
                className="w-full mt-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-900/20"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> GENERATING...</>
                ) : (
                  <><Sparkles className="w-5 h-5" /> GENERATE ASSETS</>
                )}
              </button>
            </div>
          </div>

          {/* OUTPUT (Direita) */}
          <div className="lg:col-span-8">
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              <TabButton active={activeTab === 'twitter'} onClick={() => setActiveTab('twitter')} icon={<Twitter className="w-4 h-4" />} label="Thread" color="border-blue-500" />
              <TabButton active={activeTab === 'linkedin'} onClick={() => setActiveTab('linkedin')} icon={<Linkedin className="w-4 h-4" />} label="LinkedIn" color="border-blue-700" />
              <TabButton active={activeTab === 'tiktok'} onClick={() => setActiveTab('tiktok')} icon={<Video className="w-4 h-4" />} label="TikTok Script" color="border-pink-500" />
              <TabButton active={activeTab === 'email'} onClick={() => setActiveTab('email')} icon={<Mail className="w-4 h-4" />} label="Newsletter" color="border-yellow-500" />
            </div>

            <div className="min-h-[400px]">
              {!result && !loading && (
                <div className="h-full border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-600 p-12">
                  <Layers className="w-12 h-12 mb-4 opacity-20" />
                  <p>Ready to multiply your content.</p>
                </div>
              )}

              {loading && (
                <div className="h-full bg-gray-900/20 border border-gray-800 rounded-xl p-8 animate-pulse space-y-4">
                  <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-800 rounded w-full"></div>
                  <div className="h-4 bg-gray-800 rounded w-5/6"></div>
                </div>
              )}

              {result && !loading && (
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderContent()}
                </motion.div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label, color }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium transition-all whitespace-nowrap border-b-2 
        ${active ? `bg-gray-800 text-white ${color}` : 'bg-transparent text-gray-500 border-transparent hover:text-gray-300 hover:bg-gray-900'}`}
    >
      {icon}
      {label}
    </button>
  )
}