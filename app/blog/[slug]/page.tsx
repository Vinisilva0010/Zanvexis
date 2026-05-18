import { getAllPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { Metadata } from "next";
import Footer from "@/app/components/sections/Footer";

// 1. Geração estática: O Next.js vai criar os HTMLs de todos os posts na hora do build.
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// 2. SEO e Metadados dinâmicos para links no X, Discord, Telegram e Google
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = getAllPosts().find((p) => p.slug === params.slug);
  
  if (!post) {
    return { title: "Log Not Found | Zanvexis" };
  }

  return {
    title: `${post.title} | Zanvexis Core Logs`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      images: post.image ? [post.image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: post.image ? [post.image] : [],
    }
  };
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getAllPosts().find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  // 3. JSON-LD para motores de busca e indexação por IA (Perplexity/SearchGPT)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    image: post.image ? [`https://zanvexis.com${post.image}`] : [],
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: "Zanvexis Engineering",
    },
    description: post.description,
  };

  return (
    <div className="flex flex-col min-h-screen bg-base">
      {/* Injeção invisível do Script de SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-grow pt-32 pb-20 px-4 md:px-12 z-20 relative">
        <article className="max-w-4xl mx-auto">
          
          {/* NAVEGAÇÃO DE RETORNO */}
          <Link 
            href="/blog"
            className="group font-mono text-xs font-bold text-support uppercase flex items-center gap-2 mb-12 hover:text-shock transition-colors w-fit"
          >
            <span className="text-shock group-hover:-translate-x-1 transition-transform">{"<-"}</span>
            RETURN TO DIRECTORY
          </Link>

          {/* CABEÇALHO DO ARTIGO */}
          <header className="mb-12 border-b-[8px] border-support pb-12">
            <div className="flex gap-4 items-center mb-6">
              <span className="font-mono text-xs md:text-sm text-shock uppercase font-bold border-[2px] border-shock px-2 py-1">
                STATUS: DEPLOYED
              </span>
              <span className="font-mono text-xs md:text-sm text-support uppercase font-bold">
                DATE: {post.date}
              </span>
            </div>

            <h1 
              className="font-title text-4xl md:text-6xl uppercase text-text leading-none mb-6" 
              style={{ textShadow: '4px 4px 0px var(--color-shock)' }}
            >
              {post.title}
            </h1>
            
            <p className="font-mono text-support text-base md:text-lg uppercase leading-relaxed max-w-2xl">
              {post.description}
            </p>
          </header>

          {/* IMAGEM DE CAPA */}
          {post.image && (
            <div className="w-full h-auto aspect-video border-[4px] border-text bg-support mb-16 overflow-hidden shadow-[8px_8px_0px_#000]">
              <img 
                src={post.image} 
                alt={`Cover mapping for ${post.title}`}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          )}

          {/* CORPO DO TEXTO ESTILIZADO (Estilo brutalista injetado via classes CSS pai) */}
          <div className="
            font-body text-text 
            [&>p]:mb-6 [&>p]:leading-relaxed [&>p]:text-lg [&>p]:text-support
            [&>h2]:font-title [&>h2]:text-3xl [&>h2]:uppercase [&>h2]:mt-16 [&>h2]:mb-6 [&>h2]:text-text
            [&>h3]:font-mono [&>h3]:text-xl [&>h3]:uppercase [&>h3]:mt-12 [&>h3]:mb-4 [&>h3]:text-shock
            [&>ul]:list-square [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2 [&>ul>li]:text-support
            [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:mb-2 [&>ol>li]:text-support
            [&>strong]:text-text [&>strong]:font-bold
            [&>blockquote]:border-l-[4px] [&>blockquote]:border-shock [&>blockquote]:pl-4 [&>blockquote]:py-2 [&>blockquote]:my-8 [&>blockquote]:bg-support/5 [&>blockquote>p]:text-text [&>blockquote>p]:mb-0
            [&>pre]:bg-black [&>pre]:border-[4px] [&>pre]:border-support [&>pre]:p-6 [&>pre]:overflow-x-auto [&>pre]:my-8 [&>pre]:shadow-[4px_4px_0px_var(--color-shock)]
            [&>pre>code]:font-mono [&>pre>code]:text-sm [&>pre>code]:text-white
            [&>code]:font-mono [&>code]:bg-support/20 [&>code]:text-shock [&>code]:px-1
          ">
            <MDXRemote source={post.content} />
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}