"use client";

import { MDXRemote } from 'next-mdx-remote';
import { LtvCalculator } from '@/src/components/tools/LtvCalculator';
import { RevenuePredictor } from '@/src/components/tools/RevenuePredictor';
import { SeoAnalyzer } from '@/src/components/tools/SeoAnalyzer';
import { GrowthSimulator } from '@/src/components/tools/GrowthSimulator';
import { ParetoAnalyzer } from '@/src/components/tools/ParetoAnalyzer';

const components = {
  LtvCalculator,
  RevenuePredictor,
  SeoAnalyzer,
  GrowthSimulator,
  ParetoAnalyzer,
};

interface MDXContentProps {
  serializedContent: any;
}

export default function MDXContent({ serializedContent }: MDXContentProps) {
  return <MDXRemote {...serializedContent} components={components} />;
}

