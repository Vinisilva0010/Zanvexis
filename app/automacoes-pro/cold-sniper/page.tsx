'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, Crosshair, Mail, Copy, Send, Briefcase, User, Loader2, Lock } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function ColdSniperPage() {
  // --- SEGURANÇA ---
  const { isLoaded, isSignedIn, user } = useUser();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (isLoaded) {
      if (!isSignedIn) {
        router.push('/sign-in');
      } else {
        // Verifica Admin ou Premium (Lógica simplificada para você)
        const email = user?.primaryEmailAddress?.emailAddress;
        if (email === 'vns.pontual77@gmail.com' || true) { // '|| true' libera pra todos logados por enquanto
          setIsAuthorized(true);
        } else {
          // router.push('/planos'); // Descomente para bloquear no futuro
        }
      }
    }
  }, [isLoaded, isSignedIn, user, router]);

  // --- APP LOGIC ---
  const [formData, setFormData] = useState({
    targetName: '',
    targetCompany: '',
    context: '',
    myOffer: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  if (!isLoaded || !isAuthorized) return <div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="w-8 h-8 text-green-500 animate-spin"/></div>;

  const handleFire = async () => {
    if (!formData.targetCompany || !formData.myOffer) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/cold-sniper', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.personalized) setResult(data);
    } catch (error) {
      alert('Alvo perdido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050a05] text-white p-6 pb-32 font-sans selection:bg-green-500 selection:text-black">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Tático */}
        <header className="mb-12 border-b border-green-900/30 pb-6 flex items-center gap-4">
          <div className="bg-green-900/20 p-3 rounded-lg border border-green-500/20">
            <Crosshair className="w-8 h-8 text-green-500" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase">
              Cold Outreach <span className="text-green-500">Sniper</span>
            </h1>
            <p className="text-gray-500 text-sm font-mono tracking-widest">
              AI SALES ASSISTANT <span className="text-green-800">/</span> TARGET ACQUIRED
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* COLUNA 1: MISSION DATA (Input) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gray-900/50 border border-green-900/30 p-6 rounded-xl backdrop-blur-sm">
              <h3 className="text-green-500 font-mono text-xs uppercase mb-6 flex items-center gap-2">
                <Target className="w-4 h-4" /> Mission Parameters
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Target Name & Role</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                    <input 
                      className="w-full bg-black border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-all"
                      placeholder="Ex: John Doe, CEO"
                      value={formData.targetName}
                      onChange={e => setFormData({...formData, targetName: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Company Name</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-3 w-4 h-4 text-gray-600" />
                    <input 
                      className="w-full bg-black border border-gray-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none transition-all"
                      placeholder="Ex: Tesla Inc."
                      value={formData.targetCompany}
                      onChange={e => setFormData({...formData, targetCompany: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Intel (Context/News)</label>
                  <textarea 
                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-sm focus:border-green-500 outline-none h-20 resize-none"
                    placeholder="Ex: They just raised Series A funding..."
                    value={formData.context}
                    onChange={e => setFormData({...formData, context: e.target.value})}
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold block mb-2">Your Weapon (Offer)</label>
                  <textarea 
                    className="w-full bg-black border border-gray-700 rounded-lg p-3 text-sm focus:border-green-500 outline-none h-20 resize-none"
                    placeholder="Ex: I sell SEO services that guarantee traffic..."
                    value={formData.myOffer}
                    onChange={e => setFormData({...formData, myOffer: e.target.value})}
                  />
                </div>

                <button
                  onClick={handleFire}
                  disabled={loading || !formData.myOffer}
                  className="w-full bg-green-700 hover:bg-green-600 text-white font-black uppercase py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(21,128,61,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> CALIBRATING...</>
                  ) : (
                    <><Crosshair className="w-5 h-5" /> GENERATE EMAILS</>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* COLUNA 2: OUTPUT (Emails) */}
          <div className="lg:col-span-2 space-y-6">
            {!result && !loading && (
              <div className="h-full border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-600 p-12 opacity-50">
                <Mail className="w-16 h-16 mb-4" />
                <p className="font-mono text-sm">WAITING FOR TARGET DATA...</p>
              </div>
            )}

            {loading && (
              <div className="space-y-4 animate-pulse">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-40 bg-gray-900/30 rounded-xl border border-gray-800"></div>
                ))}
              </div>
            )}

            {result && (
              <div className="space-y-6">
                {/* Card 1: Personalizado */}
                <EmailCard 
                  type="The Researcher (Personalized)" 
                  data={result.personalized} 
                  color="border-blue-500/30" 
                  badge="bg-blue-500/10 text-blue-400"
                />
                
                {/* Card 2: Focado na Dor */}
                <EmailCard 
                  type="The Pain Killer (Problem Focused)" 
                  data={result.pain_focused} 
                  color="border-red-500/30" 
                  badge="bg-red-500/10 text-red-400"
                />

                {/* Card 3: Curto e Direto */}
                <EmailCard 
                  type="The Quick Jab (Short & Direct)" 
                  data={result.short_direct} 
                  color="border-green-500/30" 
                  badge="bg-green-500/10 text-green-400"
                />
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

// Componente de Card de Email
function EmailCard({ type, data, color, badge }: any) {
  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copiado!');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gray-900/40 border ${color} p-6 rounded-xl relative group hover:bg-gray-900/60 transition-colors`}
    >
      <div className={`inline-block px-3 py-1 rounded text-xs font-bold uppercase mb-4 ${badge}`}>
        {type}
      </div>
      
      <div className="mb-4">
        <span className="text-gray-500 text-xs uppercase font-bold mr-2">Subject:</span>
        <span className="text-white font-medium">{data.subject}</span>
        <button onClick={() => copy(data.subject)} className="ml-2 text-gray-600 hover:text-white transition-colors">
          <Copy className="w-3 h-3" />
        </button>
      </div>

      <div className="bg-black/30 p-4 rounded-lg text-gray-300 text-sm whitespace-pre-wrap leading-relaxed border border-gray-800">
        {data.body}
      </div>

      <button 
        onClick={() => copy(data.body)}
        className="mt-4 flex items-center gap-2 text-xs font-bold uppercase text-gray-500 hover:text-white transition-colors"
      >
        <Copy className="w-4 h-4" /> Copy Body Text
      </button>
    </motion.div>
  );
}