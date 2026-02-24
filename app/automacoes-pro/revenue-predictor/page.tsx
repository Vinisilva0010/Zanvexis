"use client";

import dynamic from 'next/dynamic';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Blindagem SSR
const RevenuePredictor = dynamic(
  () => import('@/src/components/tools/RevenuePredictor').then(mod => mod.RevenuePredictor),
  { ssr: false }
);

export default function RevenuePredictorPage() {
  return (
    <div className="min-h-screen bg-black p-6 md:p-12">
      <Link href="/dashboard" className="text-gray-500 hover:text-white flex items-center gap-2 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
      
      <div className="max-w-4xl mx-auto mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Revenue <span className="text-cyan-400">Predictor AI</span>
        </h1>
        <p className="text-gray-400">
          Use our linear regression algorithm to forecast your company's growth based on recent performance.
        </p>
      </div>

      <RevenuePredictor />
    </div>
  );
}