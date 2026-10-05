import { getAllPosts } from "@/lib/blog";
import { relatedPostsForPost, servicesForPost } from "@/lib/related";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata, absoluteUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { breadcrumbSchema, ORGANIZATION_ID, PERSON_ID } from "@/lib/jsonld";
import JsonLd from "@/app/components/JsonLd";

export async function generateStaticParams() {
  const posts = getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = getAllPosts().find((p) => p.slug === params.slug);

  if (!post) {
    return { title: "Article Not Found", robots: { index: false } };
  }

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image || undefined,
    imageAlt: post.title,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated || post.date,
  });
}

export default function BlogPost({
  params,
}: {
  params: { slug: string };
}) {
  const allPosts = getAllPosts();

  const post = allPosts.find((p) => p.slug === params.slug);

  const relatedPosts = relatedPostsForPost(params.slug);
  const relatedServices = servicesForPost(params.slug);

  if (!post) {
    notFound();
  }

  const url = absoluteUrl(`/blog/${post.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    image: post.image ? [absoluteUrl(post.image)] : [absoluteUrl(DEFAULT_OG_IMAGE)],
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
  const breadcrumbJsonLd = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-base">
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <main className="relative z-20 flex-grow px-4 pb-20 pt-32 md:px-12">
        <article className="mx-auto max-w-4xl">
          <div className="mb-12">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex flex-wrap items-center gap-2 font-mono text-xs uppercase"
            >
              <Link
                href="/"
                className="text-support hover:text-shock"
              >
                Home
              </Link>

              <span className="text-shock">/</span>

              <Link
                href="/blog"
                className="text-support hover:text-shock"
              >
                Blog
              </Link>

              <span className="text-shock">/</span>

              <span className="max-w-[260px] truncate text-text">
                {post.title}
              </span>
            </nav>

            <Link
              href="/blog"
              className="group flex w-fit items-center gap-2 font-mono text-xs font-bold uppercase text-support transition-colors hover:text-shock"
            >
              <span className="text-shock transition-transform group-hover:-translate-x-1">
                {"<-"}
              </span>
              Return to directory
            </Link>
          </div>

          <header className="mb-12 border-b-[8px] border-support pb-12">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="border-[2px] border-shock px-2 py-1 font-mono text-xs font-bold uppercase text-shock md:text-sm">
                STATUS: DEPLOYED
              </span>

              <span className="font-mono text-xs font-bold uppercase text-text md:text-sm">
                AUTHOR:{" "}
                <Link href="/profile-vinicius" rel="author" className="underline-offset-4 hover:text-shock hover:underline">
                  VINICIUS PONTUAL
                </Link>
              </span>

              <span className="font-mono text-xs font-bold uppercase text-text md:text-sm">
                PUBLISHED: {post.date}
              </span>

              {post.updated && (
                <span className="font-mono text-xs font-bold uppercase text-text md:text-sm">
                  UPDATED: {post.updated}
                </span>
              )}
            </div>

            <h1
              className="mb-6 font-title text-4xl uppercase leading-none text-text md:text-6xl"
              style={{
                textShadow: "4px 4px 0px var(--color-shock)",
              }}
            >
              {post.title}
            </h1>

            <p className="max-w-2xl font-mono text-base uppercase leading-relaxed text-support md:text-lg">
              {post.description}
            </p>
          </header>

          {post.image && (
            <div className="mb-16 aspect-video h-auto w-full overflow-hidden border-[4px] border-text bg-support shadow-[8px_8px_0px_#000]">
              <Image
                src={post.image}
                alt={`Cover image for ${post.title}`}
                width={1168}
                height={784}
                sizes="(max-width: 896px) 100vw, 896px"
                priority
                className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
              />
            </div>
          )}

          <div
            className="
              font-body text-text
              [&>p]:mb-6 [&>p]:text-lg [&>p]:leading-relaxed [&>p]:text-support
              [&>h2]:mb-6 [&>h2]:mt-16 [&>h2]:font-title [&>h2]:text-3xl [&>h2]:uppercase [&>h2]:text-text
              [&>h3]:mb-4 [&>h3]:mt-12 [&>h3]:font-mono [&>h3]:text-xl [&>h3]:uppercase [&>h3]:text-shock
              [&>ul]:mb-6 [&>ul]:list-square [&>ul]:pl-6 [&>ul>li]:mb-2 [&>ul>li]:text-support
              [&>ol]:mb-6 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol>li]:mb-2 [&>ol>li]:text-support
              [&>strong]:font-bold [&>strong]:text-text
              [&>blockquote]:my-8 [&>blockquote]:border-l-[4px] [&>blockquote]:border-shock [&>blockquote]:bg-support/5 [&>blockquote]:py-2 [&>blockquote]:pl-4
              [&>blockquote>p]:mb-0 [&>blockquote>p]:text-text
              [&>pre]:my-8 [&>pre]:overflow-x-auto [&>pre]:border-[4px] [&>pre]:border-support [&>pre]:bg-black [&>pre]:p-6 [&>pre]:shadow-[4px_4px_0px_var(--color-shock)]
              [&>pre>code]:font-mono [&>pre>code]:text-sm [&>pre>code]:text-white
              [&>code]:bg-support/20 [&>code]:px-1 [&>code]:font-mono [&>code]:text-shock
            "
          >
            <MDXRemote source={post.content} />
          </div>

          <section className="mt-10 border-[4px] border-black bg-base p-8 shadow-[8px_8px_0px_#000] md:p-12">
            <div className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-shock">
              Zanvexis Services
            </div>

            <h2 className="mb-5 font-title text-3xl uppercase leading-tight text-text md:text-5xl">
              Need help building secure technology?
            </h2>

            <p className="mb-8 max-w-2xl font-mono text-base leading-relaxed text-text md:text-lg">
              Explore how Zanvexis helps teams build secure software, blockchain
              systems, intelligent platforms, and high-performance infrastructure.
            </p>

            {relatedServices.length > 0 && (
              <ul className="mb-8 flex flex-col gap-3">
                {relatedServices.map((service) => (
                  <li key={service.path}>
                    <Link
                      href={service.path}
                      className="group block border-l-[4px] border-shock pl-4"
                    >
                      <span className="font-mono text-sm font-bold uppercase text-text group-hover:text-shock md:text-base">
                        {service.title} →
                      </span>
                      <span className="mt-1 block font-mono text-xs leading-relaxed text-support md:text-sm">
                        {service.description}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex border-[4px] border-black bg-shock px-6 py-4 font-mono text-sm font-bold uppercase tracking-wide text-black transition-all hover:-translate-y-1 hover:bg-identity hover:text-text"
              >
                Explore all services →
              </Link>
              <Link
                href="/contact"
                className="inline-flex border-[4px] border-black bg-base px-6 py-4 font-mono text-sm font-bold uppercase tracking-wide text-text transition-all hover:-translate-y-1 hover:bg-identity"
              >
                Discuss your project →
              </Link>
            </div>
          </section>

          <section className="relative mt-24 border-t-[6px] border-shock pt-10">
  <div className="mb-8 flex items-end justify-between gap-6">
    <div>
      <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-shock">
        Continue reading
      </p>

      <h2 className="mt-2 font-display text-3xl font-bold uppercase text-identity md:text-4xl">
        Related articles
      </h2>
    </div>

    <span className="hidden font-mono text-xs font-bold uppercase text-identity md:block">
      [ 03 SIGNALS ]
    </span>
  </div>

  <div className="grid gap-6 md:grid-cols-3">
    {relatedPosts.map((relatedPost, index) => (
      <Link
        key={relatedPost.slug}
        href={`/blog/${relatedPost.slug}`}
        className="group relative flex min-h-[300px] flex-col justify-between overflow-hidden border-[3px] border-identity bg-base p-6 shadow-[8px_8px_0px_var(--color-shock)] transition-all duration-300 hover:-translate-y-2 hover:border-shock hover:bg-identity hover:shadow-[12px_12px_0px_var(--color-shock)]"
      >
        <div>
          <div className="mb-8 flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-shock">
              0{index + 1}
            </span>

            <span className="font-mono text-xs uppercase text-identity transition-colors group-hover:text-base">
              {relatedPost.date}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold uppercase leading-tight text-identity transition-colors group-hover:text-base">
            {relatedPost.title}
          </h3>

          <p className="mt-4 line-clamp-3 text-sm leading-6 text-identity/80 transition-colors group-hover:text-base/80">
            {relatedPost.description}
          </p>
        </div>

        <div className="mt-8 flex items-center justify-between border-t-2 border-identity pt-4 transition-colors group-hover:border-base">
          <span className="font-mono text-xs font-bold uppercase text-shock">
            Read article
          </span>

          <span className="text-2xl text-shock transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </div>

        <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rotate-45 border-[6px] border-shock opacity-20 transition-all duration-300 group-hover:scale-150 group-hover:opacity-100" />
      </Link>
    ))}
  </div>
</section>
        </article>
      </main>

      <Footer />
    </div>
  );
}