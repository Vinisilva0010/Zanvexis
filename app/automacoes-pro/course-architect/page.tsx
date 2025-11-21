'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Layers, Gift, Copy, Loader2, Sparkles } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function CourseArchitectPage() {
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
  const [input, setInput] = useState({
    topic: '',
    audience: '',
    level: 'Beginner'
  });
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState<any>(null);

  if (!isLoaded || !isAuthorized) return <div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="w-8 h-8 text-violet-500 animate-spin"/></div>;

  const handleBuild = async () => {
    if (!input.topic) return;
    setLoading(true);
    setCourse(null);

    try {
      const res = await fetch('/api/ai/course-architect', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (data.courseTitle) setCourse(data);
    } catch (error) {
      alert('Erro na construção do curso. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Conteúdo copiado!');
  };

  return (
    <div className="min-h-screen bg-[#0a0510] text-white p-6 pb-32 font-sans selection:bg-violet-500 selection:text-white pt-28">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-violet-900/30 rounded-xl mb-4 border border-violet-500/30">
            <GraduationCap className="w-8 h-8 text-violet-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white mb-2">
            DIGITAL COURSE <span className="text-violet-500">ARCHITECT</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transform your knowledge into a profitable digital asset. Generate a complete curriculum in seconds.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* INPUTS (Esquerda) */}
          <div className="lg:col-span-4">
            <div className="bg-gray-900/50 border border-violet-900/50 p-8 rounded-2xl backdrop-blur-sm sticky top-24">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-violet-400 mb-2 uppercase tracking-wider">Course Topic</label>
                  <input 
                    className="w-full bg-black border border-gray-700 rounded-lg p-4 text-sm focus:border-violet-500 outline-none transition-all"
                    placeholder="Ex: Python for Finance, Vegan Cooking..."
                    value={input.topic}
                    onChange={e => setInput({...input, topic: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-violet-400 mb-2 uppercase tracking-wider">Target Audience</label>
                  <input 
                    className="w-full bg-black border border-gray-700 rounded-lg p-4 text-sm focus:border-violet-500 outline-none transition-all"
                    placeholder="Ex: College Students, Busy Moms..."
                    value={input.audience}
                    onChange={e => setInput({...input, audience: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-violet-400 mb-2 uppercase tracking-wider">Difficulty Level</label>
                  <select 
                    className="w-full bg-black border border-gray-700 rounded-lg p-4 text-sm focus:border-violet-500 outline-none transition-all"
                    value={input.level}
                    onChange={e => setInput({...input, level: e.target.value})}
                  >
                    <option value="Beginner">Beginner (Zero to One)</option>
                    <option value="Intermediate">Intermediate (Upskilling)</option>
                    <option value="Advanced">Advanced (Mastery)</option>
                  </select>
                </div>

                <button
                  onClick={handleBuild}
                  disabled={loading || !input.topic}
                  className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> ARCHITECTING...</>
                  ) : (
                    <><Sparkles className="w-5 h-5" /> BUILD CURRICULUM</>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* OUTPUT (Direita) */}
          <div className="lg:col-span-8">
            {!course && !loading && (
              <div className="h-full border-2 border-dashed border-gray-800 rounded-2xl flex flex-col items-center justify-center text-gray-600 p-12 min-h-[400px]">
                <BookOpen className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-mono text-sm">Waiting for blueprint parameters...</p>
              </div>
            )}

            {loading && (
              <div className="space-y-6 animate-pulse">
                <div className="h-24 bg-gray-900 rounded-xl w-full"></div>
                {[1,2,3,4].map(i => (
                  <div key={i} className="h-40 bg-gray-900/50 rounded-xl border border-gray-800"></div>
                ))}
              </div>
            )}

            {course && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                {/* Title Card */}
                <div className="bg-gradient-to-r from-violet-900/40 to-fuchsia-900/40 border border-violet-500/30 p-8 rounded-2xl text-center relative group">
                  <h2 className="text-3xl font-bold text-white mb-2">{course.courseTitle}</h2>
                  <p className="text-violet-200 italic text-lg">{course.subtitle}</p>
                  <button onClick={() => copyToClipboard(`${course.courseTitle}\n${course.subtitle}`)} className="absolute top-4 right-4 text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Copy className="w-5 h-5" />
                  </button>
                </div>

                {/* Modules Grid */}
                <div className="grid gap-6">
                  {course.modules.map((mod: any, i: number) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-gray-900/40 border border-gray-800 p-6 rounded-xl hover:border-violet-500/40 transition-all group"
                    >
                      <div className="flex items-start gap-4">
                        <div className="bg-violet-500/10 text-violet-400 font-bold px-3 py-1 rounded text-sm whitespace-nowrap mt-1">
                          MOD {i + 1}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-2">{mod.title}</h3>
                          <p className="text-gray-400 text-sm mb-4">{mod.objective}</p>
                          
                          <div className="space-y-2 pl-4 border-l-2 border-gray-800">
                            {mod.lessons.map((lesson: string, j: number) => (
                              <div key={j} className="flex items-center gap-2 text-gray-300 text-sm">
                                <div className="w-1.5 h-1.5 bg-violet-500 rounded-full"></div>
                                {lesson}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Bonus Idea */}
                <div className="bg-emerald-900/20 border border-emerald-500/30 p-6 rounded-xl flex items-start gap-4">
                  <div className="bg-emerald-500/10 p-2 rounded-lg">
                    <Gift className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-emerald-400 font-bold uppercase text-xs tracking-widest mb-1">Pro Tip: Lead Magnet / Bonus</h4>
                    <p className="text-emerald-100">{course.bonusIdea}</p>
                  </div>
                </div>

              </motion.div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}