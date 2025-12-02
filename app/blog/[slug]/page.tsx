import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getPostData } from '@/src/lib/blog'; // Ajuste o import
import { LtvCalculator } from '@/src/components/tools/LtvCalculator'; // Importe suas ferramentas AQUI
import { RevenuePredictor } from '@/src/components/tools/RevenuePredictor';
import { SeoAnalyzer } from '@/src/components/tools/SeoAnalyzer';
import { GrowthSimulator } from '@/src/components/tools/GrowthSimulator';
import { ParetoAnalyzer } from '@/src/components/tools/ParetoAnalyzer';

// 1. Mapeie os componentes que você quer usar nos posts
const components = {
  LtvCalculator,
  RevenuePredictor,
  SeoAnalyzer,
  GrowthSimulator,
  ParetoAnalyzer,
};

export async function generateStaticParams() {
  const postsDirectory = path.join(process.cwd(), 'content/posts');
  if (!fs.existsSync(postsDirectory)) return [];
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => ({
    slug: fileName.replace(/\.mdx$/, ''),
  }));
}

export default function Post({ params }: { params: { slug: string } }) {
  const postData = getPostData(params.slug);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Barra de Progresso / Header */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500 z-50"></div>
      
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/blog" className="text-gray-500 hover:text-white flex items-center gap-2 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar para o Blog
        </Link>

        <header className="mb-10 pb-10 border-b border-gray-800">
          <p className="text-cyan-400 text-sm font-bold tracking-wider mb-3 uppercase">Blog Zanvexis</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">{postData.title}</h1>
          <div className="flex items-center justify-between text-gray-500 text-sm">
            <span>{postData.date}</span>
            <span>Por: Vinicius</span>
          </div>
        </header>

        {/* Conteúdo do Post com MDX */}
        <article className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-cyan-400 prose-strong:text-white">
          <MDXRemote source={postData.content} components={components} />
        </article>
      </div>
    </div>
  );
}