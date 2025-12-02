import Link from 'next/link';
import { getSortedPostsData } from '@/src/lib/blog'; // Ajuste o import conforme sua pasta
import { ArrowLeft, Calendar } from 'lucide-react';

export default function BlogIndex() {
  const allPosts = getSortedPostsData();

  return (
    <div className="min-h-screen bg-black text-white p-8 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <Link href="/" className="text-gray-500 hover:text-white flex items-center gap-2 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Voltar para Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Zanvexis <span className="text-cyan-400">Insights</span></h1>
          <p className="text-xl text-gray-400">Estratégias de crescimento, métricas SaaS e tutoriais técnicos.</p>
        </div>

        <div className="grid gap-8">
          {allPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="group block bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 hover:border-cyan-500 transition-all">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                    <Calendar className="w-3 h-3" /> {post.date}
                  </div>
                  <h2 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">{post.title}</h2>
                  <p className="text-gray-400 leading-relaxed">{post.description}</p>
                </div>
              </div>
            </Link>
          ))}
          
          {allPosts.length === 0 && (
            <div className="text-center text-gray-500 py-20">
              Nenhum post encontrado. Crie um arquivo .mdx na pasta content/posts.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}