"use client";

import dynamic from 'next/dynamic';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Blindagem SSR
const GrowthSimulator = dynamic(
  () => import('@/src/components/tools/GrowthSimulator').then(mod => mod.GrowthSimulator),
  { ssr: false }
);

export default function GrowthPage() {
  return (
    <div className="min-h-screen bg-black p-6 md:p-12">
      <Link href="/dashboard" className="text-gray-500 hover:text-white flex items-center gap-2 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
      
      <div className="max-w-4xl mx-auto mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Capital <span className="text-yellow-500">Growth AI</span>
        </h1>
        <p className="text-gray-400">
          Visualize the exponential power of compound interest. Plan your company's long-term treasury strategy.
        </p>
      </div>

      <GrowthSimulator />
    </div>
  );
}