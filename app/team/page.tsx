import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import JsonLd from "@/app/components/JsonLd";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Engineering Team",
    description:
      "Meet the Zanvexis engineering team: systems engineers and protocol builders specialized in Rust, Solana, Go backends, and low-latency infrastructure.",
    path: "/team",
    // Andre's surname, photo and profile page are still missing: re-enable indexing once filled in.
    noIndex: true,
  }),
};

interface TeamMember {
  name: string;
  role: string;
  location: string;
  photo?: string;
  profileUrl?: string;
  focus: string[];
  bio: string;
}

export default function TeamPage() {
  const teamMembers: TeamMember[] = [
    {
      name: "Vinicius Silva Pontual",
      role: "Founder & Lead Systems Architect",
      location: "São Paulo, Brazil // Remote & Global",
      photo: "/profile.png", // Path to your photo
      profileUrl: "/profile-vinicius",
      focus: ["Rust & Systems Programming", "Solana & Anchor Architecture", "HFT & MEV Execution Engines", "Go Distributed Backends"],
      bio: "Computer Science graduate and Systems Engineer specialized in low-latency infrastructure, high-frequency execution engines, and DeFi smart contract architectures. Leads technical direction, protocol modeling, and zero-trust engineering across all Zanvexis deployments.",
    },
    {
      name: "André",
      role: "Software Engineer & Systems Specialist",
      location: "Brazil // Remote & Global",
      // No photo or profile page yet: the card renders an initial block
      // and no profile button until his details are added.
      focus: ["Full-Stack Architecture", "Systems Engineering", "Backend Infrastructure", "API & Integration Pipelines"],
      bio: "Software engineer specializing in high-throughput backend services, system integration, and distributed application development. Collaborates across core platform modules, security hardening, and operational execution.",
    },
  ];

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden bg-[#0e0d0d] text-white selection:bg-[#9286fa] selection:text-black"
      style={
        {
          "--color-support": "#9286fa",
          "--color-base": "#ffffff",
          "--color-shock": "#9286fa",
          "--color-identity": "#9286fa",
        } as React.CSSProperties
      }
    >
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ])}
      />
      {/* 1. TUNEL DE FUNDO (SEVENTH ARC COM POSICIONAMENTO AJUSTADO) */}
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden">
        <div className="translate-x-16 translate-y-24 sm:translate-x-32 sm:translate-y-36">
          <svg
            aria-hidden="true"
            className="animate-zoom-void h-[70vh] w-[70vh] max-h-[600px] max-w-[600px] opacity-15 will-change-transform motion-reduce:animate-none"
            viewBox="0 0 600 600"
            fill="none"
          >
            <path
              d="M122 350C104 231 176 119 287 108C394 96 470 171 455 270C444 345 384 406 296 419"
              stroke="#ffffff"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M150 180H421L190 417H463"
              stroke="#ffffff"
              strokeWidth="24"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M183 200H393L215 384H429"
              stroke="#ffffff"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <path
              d="M125 351L151 378M432 386H465"
              stroke="#ffffff"
              strokeWidth="12"
              strokeLinecap="round"
            />

            <circle
              cx="288"
              cy="280"
              r="16"
              fill="#ffffff"
            />
          </svg>
        </div>
      </div>

      {/* 2. CONTEÚDO PRINCIPAL (Z-10) */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 lg:py-28">
        
        {/* CABEÇALHO DA PÁGINA */}
        <header className="mb-20 text-center">
          <div className="mb-4 inline-block border-[3px] border-black bg-[#9286fa] px-5 py-1.5 shadow-[4px_4px_0px_#000000]">
            <span className="font-mono text-xs font-black uppercase tracking-widest text-black">
              CORE ENGINEERING & ARCHITECTURE
            </span>
          </div>

          <h1
            className="text-5xl font-black uppercase tracking-tight text-white sm:text-7xl md:text-8xl"
            style={{
              WebkitTextStroke: "3px #9286fa",
              textShadow: "6px 6px 0px #000000",
            }}
          >
            The Team
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-xl font-bold leading-relaxed text-white sm:text-2xl">
            Systems engineers, protocol builders, and infrastructure developers specialized in low-latency software, Solana architectures, and mission-critical backends.
          </p>
        </header>

        {/* GRID DOS MEMBROS (LADO A LADO) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {teamMembers.map((member, index) => (
            <section
              key={index}
              className="flex flex-col justify-between border-4 border-white bg-[#141414]/90 p-8 shadow-[10px_10px_0px_#9286fa] sm:p-10"
            >
              <div>
                {/* QUADRADO DA FOTO */}
                <div className="relative mb-8 h-48 w-48 overflow-hidden rounded-2xl border-4 border-[#9286fa] bg-[#1a1a1a] shadow-[6px_6px_0px_#000000] sm:h-56 sm:w-56">
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(max-width: 768px) 192px, 224px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="flex h-full w-full items-center justify-center font-title text-7xl font-black text-[#9286fa]">
                      {member.name.charAt(0)}
                    </span>
                  )}
                </div>

                {/* IDENTIFICAÇÃO */}
                <span className="font-mono text-xs font-black uppercase tracking-widest text-[#9286fa]">
                  {member.location}
                </span>

                <h2
                  className="mt-2 text-3xl font-black uppercase text-white sm:text-4xl"
                  style={{
                    WebkitTextStroke: "2px #9286fa",
                    textShadow: "4px 4px 0px #000000",
                  }}
                >
                  {member.name}
                </h2>

                <h3 className="mt-2 font-mono text-base font-black uppercase text-[#9286fa] sm:text-lg">
                  {member.role}
                </h3>

                {/* BIOGRAFIA / O QUE FAZ */}
                <p className="mt-6 text-lg font-bold leading-relaxed text-white">
                  {member.bio}
                </p>

                {/* TAGS DE FOCO TÉCNICO */}
                <div className="mt-6 flex flex-wrap gap-2 border-t-2 border-white/10 pt-6">
                  {member.focus.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="border border-black bg-white px-3 py-1 font-mono text-xs font-black uppercase text-black shadow-[2px_2px_0px_#9286fa]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* BOTÃO PARA VER PERFIL COMPLETO (só quando a página existe) */}
              {member.profileUrl && (
                <div className="mt-10 pt-4">
                  <Link
                    href={member.profileUrl}
                    className="flex w-full items-center justify-between border-2 border-black bg-[#9286fa] px-6 py-4 font-mono text-sm font-black uppercase text-black shadow-[4px_4px_0px_#000000] transition-all hover:-translate-y-1 hover:bg-white"
                  >
                    <span>View Full Profile</span>
                    <span className="text-base font-bold">→</span>
                  </Link>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FOOTER */}
        <footer className="mt-24 border-t-4 border-white pt-12 text-center">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-gray-400">
            ZANVEXIS // AUTONOMOUS SYSTEMS & DISTRIBUTED PROTOCOLS
          </p>
        </footer>
      </div>
    </main>
  );
}