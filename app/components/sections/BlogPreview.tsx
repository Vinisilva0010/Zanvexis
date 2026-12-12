import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/blog";

export default function BlogPreview() {
  // Captura os 5 posts mais recentes para popular o carrossel
  const posts = getAllPosts().slice(0, 5);

  return (
    <section className="w-full bg-base border-b-[8px] border-support py-20 pl-4 md:pl-12 z-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto pr-4 md:pr-12">
        
        {/* CABEÇALHO DA SEÇÃO */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="font-title text-4xl md:text-6xl uppercase text-text leading-none" style={{ textShadow: '4px 4px 0px var(--color-shock)' }}>
              CORE LOGS
            </h2>
            <p className="font-mono text-shock text-sm uppercase tracking-widest mt-2">
              [ TECHNICAL ARTICLES & ON-CHAIN INTEL ]
            </p>
          </div>
          
          <Link 
            href="/blog" 
            aria-label="Access the full directory of technical articles and analysis"
            className="w-full md:w-auto text-center border-[4px] border-text bg-shock text-base px-6 py-3 font-mono text-sm font-bold uppercase transition-all hover:bg-transparent hover:text-text hover:-translate-y-1 shadow-[4px_4px_0px_#000] active:translate-y-0 active:shadow-none"
          >
            VIEW ALL LOGS [›]
          </Link>
        </div>
      </div>

      {/* CARROSSEL (CSS NATIVO) */}
      <div className="max-w-7xl mx-auto">
        {posts.length === 0 ? (
          <p className="font-mono text-support text-sm uppercase pr-4 md:pr-12">[ NO LOGS FOUND IN DIRECTORY ]</p>
        ) : (
          <div 
            className="flex overflow-x-auto gap-8 pb-8 pt-2 snap-x snap-mandatory scroll-smooth pr-4 md:pr-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {posts.map((post) => (
              <article 
                key={post.slug}
                className="w-[85vw] md:w-[400px] flex-shrink-0 snap-start bg-white rounded-[24px] p-6 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.12)] relative group hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] transition-all"
              >
                <div>
                  {post.image && (
                    <div className="w-full h-48 rounded-[16px] bg-[#f3e8f0] mb-4 overflow-hidden relative">
                      <Image
                        src={post.image}
                        alt={`Cover image for ${post.title}`}
                        width={1168}
                        height={784}
                        sizes="(max-width: 768px) 85vw, 400px"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  
                  <span className="font-mono text-[10px] text-shock uppercase block mb-2 font-bold">
                    // DEPLOYED: {post.date}
                  </span>
                  
                  <h3 className="font-title text-xl md:text-2xl uppercase text-[#0e0d0d] mb-3 leading-tight font-black">
                    <Link href={`/blog/${post.slug}`} className="hover:underline before:absolute before:inset-0">
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p className="font-body text-[#625b68] text-sm mb-6 leading-relaxed">
                    {post.description}
                  </p>
                </div>

                <div className="font-mono text-xs font-bold text-[#0e0d0d] uppercase flex items-center justify-between w-full border-t-[2px] border-support/30 pt-4 group-hover:text-shock transition-colors relative z-10">
                  <span>Read</span>
                  <span className="text-shock group-hover:translate-x-1 transition-transform">{"->"}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
      
      {/* Estilo embutido para esconder scrollbar em Webkit (Chrome/Safari) */}
      <style dangerouslySetInnerHTML={{__html: `
        ::-webkit-scrollbar { display: none; }
      `}} />
    </section>
  );
}
