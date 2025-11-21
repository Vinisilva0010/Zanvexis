'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Briefcase, AlertTriangle, CheckCircle, ArrowRight, Loader2, Star } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function ResumePage() {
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
  const [resumeText, setResumeText] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  if (!isLoaded || !isAuthorized) return <div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="w-8 h-8 text-blue-500 animate-spin"/></div>;

  const handleFix = async () => {
    if (!resumeText || !targetRole) return;
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/resume-fixer', {
        method: 'POST',
        body: JSON.stringify({ resumeText, targetRole }),
      });
      const data = await res.json();
      if (data.roast_score) setResult(data);
    } catch (error) {
      alert('Erro na análise. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Cor do Score
  const getScoreColor = (score: number) => {
    if (score < 50) return 'text-red-500';
    if (score < 80) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 pb-32 font-sans selection:bg-blue-500 selection:text-white pt-28">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              RESUME <span className="text-blue-500">FIXER AI</span>
            </h1>
          </div>
          <p className="text-slate-400 text-sm max-w-2xl">
            Get past the ATS robots. Turn your boring resume into a job magnet instantly.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* INPUT (Esquerda) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <label className="block text-xs font-bold text-blue-400 mb-2 uppercase tracking-wider">Target Job Title</label>
              <input 
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm focus:border-blue-500 outline-none mb-4"
                placeholder="Ex: Senior Product Manager"
                value={targetRole}
                onChange={e => setTargetRole(e.target.value)}
              />

              <label className="block text-xs font-bold text-blue-400 mb-2 uppercase tracking-wider">Paste Resume Content</label>
              <textarea 
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-4 text-sm focus:border-blue-500 outline-none min-h-[250px] resize-none text-slate-300"
                placeholder="Paste your bullet points, summary, or full text here..."
                value={resumeText}
                onChange={e => setResumeText(e.target.value)}
              />
              
              <button
                onClick={handleFix}
                disabled={loading || !resumeText}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-900/20"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> ANALYZING...</>
                ) : (
                  <><Star className="w-5 h-5" /> FIX MY RESUME</>
                )}
              </button>
            </div>
          </div>

          {/* OUTPUT (Direita) */}
          <div className="lg:col-span-7">
            {!result && !loading && (
              <div className="h-full border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-600 p-12 min-h-[400px]">
                <FileText className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-medium">Paste your resume to get feedback.</p>
              </div>
            )}

            {loading && (
              <div className="h-full bg-slate-900/50 border border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center space-y-4 animate-pulse min-h-[400px]">
                <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-blue-500 animate-spin"></div>
                <p className="text-blue-500 font-mono text-xs uppercase">Recruiter AI is reading...</p>
              </div>
            )}

            {result && (
              <div className="space-y-6">
                
                {/* CARD DE SCORE (O Roast) */}
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Resume Strength</h2>
                      <div className={`text-5xl font-black ${getScoreColor(result.roast_score)}`}>
                        {result.roast_score}<span className="text-xl text-slate-600">/100</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-red-500/10 text-red-400 px-3 py-1 rounded text-xs font-bold uppercase inline-flex items-center gap-2">
                        <AlertTriangle className="w-3 h-3" /> Critical Flaws
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-2">
                    {result.brutal_feedback.map((feedback: string, i: number) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-300 bg-black/20 p-3 rounded border-l-2 border-red-500">
                        <span className="text-red-500 font-bold">✕</span>
                        {feedback}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CARD DE CORREÇÃO (O Fix) */}
                <div className="bg-gradient-to-b from-slate-900 to-blue-950/30 border border-blue-500/30 p-6 rounded-xl">
                  <h3 className="text-blue-400 font-bold uppercase text-xs mb-6 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Optimized Versions (ATS Ready)
                  </h3>

                  <div className="space-y-6">
                    {result.fixed_version.map((item: any, i: number) => (
                      <div key={i} className="group">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                          <div className="p-3 rounded bg-red-950/20 border border-red-900/30 text-xs text-slate-400 line-through opacity-70">
                            {item.before}
                          </div>
                          <div className="p-3 rounded bg-green-950/20 border border-green-500/30 text-sm text-white font-medium shadow-lg shadow-green-900/10 flex items-start gap-2">
                            <ArrowRight className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                            {item.after}
                          </div>
                        </div>
                        <p className="text-[10px] text-blue-300/70 uppercase tracking-wide pl-2">
                          Why: {item.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}