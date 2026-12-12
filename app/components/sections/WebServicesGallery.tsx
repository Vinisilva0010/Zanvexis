"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Category = "websites" | "apps";

interface WebItem {
  id: string;
  name: string;
  desc: string;
  image: string;
  width: number;
  height: number;
  link: string;
  linkLabel: string;
  category: Category;
  external?: boolean;
}

const ITEMS: WebItem[] = [
  {
    id: "01",
    name: "Scheduling & Finance Apps",
    desc: "Scheduling and finance apps for clinics, grooming studios and shops. Concurrent Go backend with PostgreSQL and a real-time ledger, TypeScript client. One barbershop client books 2,000+ appointments a month through it.",
    image: "/images/web-services-scheduling.png",
    width: 2352,
    height: 1008,
    link: "/contact",
    linkLabel: "Start a project →",
    category: "apps",
  },
  {
    id: "02",
    name: "Lais Laurentino",
    desc: "Website for a podology clinic in Jardim Aricanduva, São Paulo. Appointment lookup, FAQ, blog, WhatsApp and Instagram — built entirely by Zanvexis.",
    image: "/images/web-services-lais.png",
    width: 1920,
    height: 1280,
    link: "https://www.laislaurentino.com.br/",
    linkLabel: "Visit site →",
    category: "websites",
    external: true,
  },
  {
    id: "03",
    name: "Scheduling for clinics",
    desc: "The scheduling and finance system, set up for a clinic: appointments and a real-time ledger, so bookings and billing stay in one place.",
    image: "/images/web-services-clinic.png",
    width: 1920,
    height: 1280,
    link: "/contact",
    linkLabel: "Start a project →",
    category: "apps",
  },
  {
    id: "04",
    name: "Scheduling for shops",
    desc: "The scheduling and finance system, set up for a shop: bookings, sales and a ledger that updates in real time.",
    image: "/images/web-services-shop.png",
    width: 1920,
    height: 1280,
    link: "/contact",
    linkLabel: "Start a project →",
    category: "apps",
  },
];

const FILTERS = [
  { id: "all", label: "All" },
  { id: "websites", label: "Websites" },
  { id: "apps", label: "Apps" },
] as const;

export default function WebServicesGallery() {
  const [filter, setFilter] = useState<string>("all");
  const visible = ITEMS.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div>
      {/* Filter pills, Gemini Labs style */}
      <div className="flex flex-wrap gap-3 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`font-mono text-sm uppercase font-bold px-6 py-2 rounded-full border-2 transition-all ${
              filter === f.id
                ? "bg-[#0e0d0d] text-white border-[#0e0d0d]"
                : "bg-white/70 text-[#0e0d0d] border-[#0e0d0d]/20 hover:border-[#0e0d0d]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((item) => (
          <article
            key={item.id}
            className="group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] flex flex-col"
          >
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f3e8f0]">
              <Image
                src={item.image}
                alt={`${item.name} preview`}
                width={item.width}
                height={item.height}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col gap-3 p-6 flex-1">
              <span className="font-mono text-xs text-shock uppercase tracking-widest">
                [{item.category === "websites" ? "Website" : "App"}]
              </span>
              <h3 className="font-title text-2xl uppercase text-[#0e0d0d] m-0 leading-tight">
                {item.name}
              </h3>
              <p className="font-body text-[#625b68] text-sm leading-relaxed m-0 flex-1">
                {item.desc}
              </p>
              <Link
                href={item.link}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="font-mono text-sm text-[#0e0d0d] font-bold hover:text-shock transition-colors"
              >
                {item.linkLabel}
              </Link>
            </div>
          </article>
        ))}

        {/* CTA card, always visible */}
        <article className="group bg-[#0e0d0d] rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] flex flex-col p-6">
          <span className="font-mono text-xs text-shock uppercase tracking-widest">
            [ Your project ]
          </span>
          <h3 className="font-title text-2xl uppercase text-white m-0 leading-tight mt-3">
            Your website or app
          </h3>
          <p className="font-body text-white/70 text-sm leading-relaxed m-0 flex-1 mt-3">
            Have a site or an app in mind? Tell us what you need and we will
            build it.
          </p>
          <Link
            href="/contact"
            className="font-mono text-sm text-white font-bold hover:text-shock transition-colors mt-6"
          >
            Start a project →
          </Link>
        </article>
      </div>
    </div>
  );
}
