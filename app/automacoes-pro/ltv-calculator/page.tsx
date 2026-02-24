"use client";

import dynamic from 'next/dynamic';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Blindagem SSR
const LtvCalculator = dynamic(
  () => import('@/src/components/tools/LtvCalculator').then(mod => mod.LtvCalculator),
  { ssr: false }
);

export default function LtvCalculatorPage() {
  return (
    <div className="min-h-screen bg-black p-6 md:p-12">
      <Link href="/dashboard" className="text-gray-500 hover:text-white flex items-center gap-2 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
      
      <div className="max-w-4xl mx-auto mb-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          SaaS <span className="text-pink-500">Growth Calculator</span>
        </h1>
        <p className="text-gray-400">
          Calculate your unit economics instantly. Find your LTV, CAC Ratio, and profitability break-even point.
        </p>
      </div>

      <LtvCalculator />
    </div>
  );
}