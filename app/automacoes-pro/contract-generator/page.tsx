'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, ShieldCheck, Printer, Loader2, PenTool } from 'lucide-react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function ContractPage() {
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

  // NOVOS ESTADOS PARA ENDEREÇO
  const [formData, setFormData] = useState({
    providerName: '',
    providerAddress: '', // Novo
    clientName: '',
    clientAddress: '',   // Novo
    serviceDetails: '',
    paymentAmount: '',
    deadline: ''
  });
  const [loading, setLoading] = useState(false);
  const [contract, setContract] = useState<any>(null);

  if (!isLoaded || !isAuthorized) return <div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="w-8 h-8 text-slate-500 animate-spin"/></div>;

  const handleGenerate = async () => {
    if (!formData.serviceDetails) return;
    setLoading(true);
    setContract(null);

    try {
      const res = await fetch('/api/ai/contract-generator', {
        method: 'POST',
        body: JSON.stringify({
          ...formData,
          date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) // Data automática em Inglês
        }),
      });
      const data = await res.json();
      if (data.title) setContract(data);
    } catch (error) {
      alert('Erro ao redigir contrato. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const printContract = () => {
    window.print();
  };

  return (
    // CORREÇÃO DO LAYOUT: Mudei 'p-6' para 'pt-28 px-6 pb-32' (Mais espaço no topo)
    <div className="min-h-screen bg-[#eef2f6] text-slate-900 pt-28 px-6 pb-32 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-slate-600" />
              IRONCLAD <span className="text-slate-500">CONTRACT AI</span>
            </h1>
            <p className="text-slate-500 text-sm mt-1">Automated Legal Documents for Professionals</p>
          </div>
          {contract && (
            <button 
              onClick={printContract}
              className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded hover:bg-slate-800 transition-colors shadow-lg"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* COLUNA 1: DADOS (Esquerda) */}
          <div className="lg:col-span-4 print:hidden"> 
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 sticky top-24">
              <h3 className="text-xs font-bold text-slate-400 uppercase mb-6 tracking-wider">Contract Details</h3>
              
              <div className="space-y-4">
                
                {/* PRESTADOR */}
                <div className="p-3 bg-slate-50 rounded border border-slate-100">
                  <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">You (Provider)</label>
                  <input 
                    className="w-full bg-white border border-slate-200 rounded p-2 text-sm mb-2 focus:border-slate-500 outline-none"
                    placeholder="Full Name / Company"
                    value={formData.providerName}
                    onChange={e => setFormData({...formData, providerName: e.target.value})}
                  />
                  <input 
                    className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:border-slate-500 outline-none"
                    placeholder="City, State, Country"
                    value={formData.providerAddress}
                    onChange={e => setFormData({...formData, providerAddress: e.target.value})}
                  />
                </div>

                {/* CLIENTE */}
                <div className="p-3 bg-slate-50 rounded border border-slate-100">
                  <label className="block text-xs font-bold text-slate-700 mb-2 uppercase">The Client</label>
                  <input 
                    className="w-full bg-white border border-slate-200 rounded p-2 text-sm mb-2 focus:border-slate-500 outline-none"
                    placeholder="Client Company Name"
                    value={formData.clientName}
                    onChange={e => setFormData({...formData, clientName: e.target.value})}
                  />
                  <input 
                    className="w-full bg-white border border-slate-200 rounded p-2 text-sm focus:border-slate-500 outline-none"
                    placeholder="Client Address"
                    value={formData.clientAddress}
                    onChange={e => setFormData({...formData, clientAddress: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Service Scope</label>
                  <textarea 
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:border-slate-500 outline-none h-24 resize-none"
                    placeholder="Ex: Development of a Next.js website with 5 pages..."
                    value={formData.serviceDetails}
                    onChange={e => setFormData({...formData, serviceDetails: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Amount ($)</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:border-slate-500 outline-none"
                      placeholder="$5,000"
                      value={formData.paymentAmount}
                      onChange={e => setFormData({...formData, paymentAmount: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">Deadline</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:border-slate-500 outline-none"
                      placeholder="30 Days"
                      value={formData.deadline}
                      onChange={e => setFormData({...formData, deadline: e.target.value})}
                    />
                  </div>
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={loading || !formData.serviceDetails}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 shadow-xl"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> DRAFTING...</>
                  ) : (
                    <><PenTool className="w-5 h-5" /> GENERATE CONTRACT</>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* COLUNA 2: O CONTRATO (Direita) */}
          <div className="lg:col-span-8">
            {!contract && !loading && (
              <div className="h-full border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 p-12 min-h-[500px]">
                <FileText className="w-16 h-16 mb-4 opacity-20" />
                <p className="font-medium">Fill the details to generate a legal agreement.</p>
              </div>
            )}

            {loading && (
              <div className="bg-white shadow-xl rounded-sm min-h-[600px] p-12 animate-pulse">
                <div className="h-8 bg-slate-100 w-1/3 mx-auto mb-12"></div>
                <div className="space-y-4">
                  {[1,2,3,4,5,6].map(i => <div key={i} className="h-4 bg-slate-100 w-full"></div>)}
                </div>
              </div>
            )}

            {contract && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white shadow-2xl rounded-sm p-10 md:p-16 min-h-[800px] text-justify relative print:shadow-none print:p-0 print:m-0 print:w-full"
              >
                {/* Cabeçalho do Papel */}
                <div className="text-center mb-12 border-b-2 border-black pb-6">
                  <h2 className="text-2xl font-serif font-bold uppercase tracking-widest text-black mb-2">{contract.title}</h2>
                  <p className="text-xs text-slate-500 font-mono">GENERATED BY ZANVEXIS LEGAL AI • ID: {Math.floor(Math.random()*99999)}</p>
                </div>

                <div className="font-serif text-slate-800 leading-relaxed space-y-6">
                  <p className="mb-8 font-medium">{contract.introduction}</p>

                  {contract.clauses.map((clause: any, i: number) => (
                    <div key={i} className="mb-6">
                      <h4 className="font-bold text-black uppercase text-sm mb-2">{clause.title}</h4>
                      <p className="text-sm">{clause.content}</p>
                    </div>
                  ))}

                  <div className="mt-24 pt-8 border-t border-slate-300 grid grid-cols-2 gap-12 page-break-inside-avoid">
                    <div>
                      <div className="h-16 border-b border-black mb-2"></div>
                      <p className="text-xs uppercase font-bold">Provider Signature</p>
                      <p className="text-xs text-slate-500 mt-1">{formData.providerName}</p>
                      <p className="text-xs text-slate-400">{new Date().toLocaleDateString()}</p>
                    </div>
                    <div>
                      <div className="h-16 border-b border-black mb-2"></div>
                      <p className="text-xs uppercase font-bold">Client Signature</p>
                      <p className="text-xs text-slate-500 mt-1">{formData.clientName}</p>
                    </div>
                  </div>
                </div>
                
                {/* Selo D'água (Não sai na impressão se o browser não deixar, mas ajuda no visual) */}
                <div className="absolute bottom-8 right-8 opacity-5 rotate-[-15deg] pointer-events-none print:hidden">
                  <ShieldCheck className="w-40 h-40 text-slate-900" />
                </div>
              </motion.div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}