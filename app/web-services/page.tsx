import WebServicesGallery from "@/app/components/sections/WebServicesGallery";
import Reveal from "@/app/components/sections/Reveal";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Websites & Apps",
    description:
      "Websites and apps built by Zanvexis for clinics, shops and small businesses — scheduling and finance apps, and the Lais Laurentino podology website.",
    path: "/web-services",
    keywords: ["web design", "websites", "apps", "scheduling app", "Zanvexis"],
  }),
  title: { absolute: "Websites & Apps | Zanvexis" },
};

const MARQUEE_ITEMS = [
  "WEBSITES",
  "WEB APPS",
  "SCHEDULING",
  "BOOKING",
  "FINANCE",
  "DASHBOARDS",
  "MOBILE",
  "RESPONSIVE",
];

const WHAT_WE_BUILD = [
  {
    id: "01",
    label: "Websites",
    title: "Custom websites",
    desc: "Websites for clinics, shops and small businesses — pages, booking, contact and content, in one place. Built to load fast and to work on any screen.",
  },
  {
    id: "02",
    label: "Web apps",
    title: "Apps that run the business",
    desc: "Web apps that run your day: scheduling, client records, payments and finance in one system, instead of five tools that do not talk to each other.",
  },
  {
    id: "03",
    label: "Scheduling & finance",
    title: "Booking + ledger, together",
    desc: "Appointments and money in the same place: a concurrent Go backend with PostgreSQL and a real-time ledger, so bookings, sales and billing never get lost.",
  },
];

export default function WebServicesPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#f9d3ea] overflow-hidden">
      {/* Soft blobs, Gemini Labs style */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#f7a8d8] opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -right-40 w-[560px] h-[560px] rounded-full bg-[#f9b8e0] opacity-50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-[#fbcfe8] opacity-60 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-12 pt-32 pb-20 flex flex-col gap-24">
        {/* HERO */}
        <header className="max-w-3xl">
          <span className="font-mono text-shock text-sm uppercase tracking-widest block mb-4">
            [ WEB SERVICES ]
          </span>
          <h1 className="font-title text-6xl md:text-7xl uppercase text-[#0e0d0d] m-0 leading-[0.9]">
            Websites
            <br />
            &amp; Apps
          </h1>
          <p className="font-body text-[#625b68] text-lg leading-relaxed mt-6 max-w-2xl">
            Websites and apps we built for clinics, shops and small
            businesses. This work is separate from the crypto and AI work on
            the main site.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center mt-8 border-[4px] border-[#0e0d0d] bg-[#0e0d0d] text-white px-8 py-4 font-mono text-sm font-bold uppercase shadow-[4px_4px_0px_rgba(0,0,0,0.25)] hover:bg-transparent hover:text-[#0e0d0d] transition-all"
          >
            Start a project →
          </Link>
        </header>

        {/* MARQUEE */}
        <div className="relative -mx-4 md:-mx-12 bg-[#0e0d0d] py-4 overflow-hidden">
          <div className="animate-marquee-left flex w-max whitespace-nowrap">
            {[0, 1].map((copy) => (
              <span key={copy} className="flex items-center">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="font-title text-2xl uppercase text-white mx-6"
                  >
                    {item}
                    <span className="text-shock ml-12">//</span>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* WHAT WE BUILD */}
        <Reveal>
          <div className="flex flex-col gap-10">
            <div>
              <span className="font-mono text-shock text-sm uppercase tracking-widest block mb-2">
                [ WHAT WE BUILD ]
              </span>
              <h2 className="font-title text-5xl uppercase text-[#0e0d0d] m-0 leading-[0.9]">
                One system,
                <br />
                your whole day
              </h2>
              <p className="font-body text-[#625b68] text-lg leading-relaxed mt-4 max-w-2xl">
                Not a landing page and a prayer. Websites and apps that carry
                the work: booking, clients, payments and finance, built as one
                thing.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHAT_WE_BUILD.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white rounded-[24px] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)] flex flex-col gap-4"
                >
                  <span className="font-mono text-xs text-shock uppercase tracking-widest">
                    [{item.label}]
                  </span>
                  <h3 className="font-title text-2xl uppercase text-[#0e0d0d] m-0 leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-body text-[#625b68] text-sm leading-relaxed m-0">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>

        {/* EXAMPLES */}
        <Reveal>
          <div className="flex flex-col gap-10">
            <div>
              <span className="font-mono text-shock text-sm uppercase tracking-widest block mb-2">
                [ EXAMPLES ]
              </span>
              <h2 className="font-title text-5xl uppercase text-[#0e0d0d] m-0 leading-[0.9]">
                Work we&apos;ve shipped
              </h2>
              <p className="font-body text-[#625b68] text-lg leading-relaxed mt-4 max-w-2xl">
                Real work for real businesses. One scheduling and finance
                system, running in different kinds of business — and a website
                for a clinic that patients actually use.
              </p>
            </div>
            <WebServicesGallery />
          </div>
        </Reveal>

        {/* DESKTOP & MOBILE */}
        <Reveal>
          <div className="flex flex-col gap-10">
            <div>
              <span className="font-mono text-shock text-sm uppercase tracking-widest block mb-2">
                [ DESKTOP &amp; MOBILE ]
              </span>
              <h2 className="font-title text-5xl uppercase text-[#0e0d0d] m-0 leading-[0.9]">
                One site,
                <br />
                every screen
              </h2>
              <p className="font-body text-[#625b68] text-lg leading-relaxed mt-4 max-w-2xl">
                Every website and app is built for both: full layouts on a
                desktop, the same experience on a phone. No separate mobile
                site, no cut-down version.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f3e8f0]">
                  <Image
                    src="/images/web-services-desktop.png"
                    alt="Website on a desktop screen"
                    width={1920}
                    height={1280}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-title text-2xl uppercase text-[#0e0d0d] m-0 leading-tight">
                    Desktop
                  </h3>
                  <p className="font-body text-[#625b68] text-sm leading-relaxed mt-3 mb-0">
                    Full layouts, dashboards and booking flows — built for a
                    big screen and a keyboard.
                  </p>
                </div>
              </article>
              <article className="group bg-white rounded-[24px] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.18)]">
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#f3e8f0]">
                  <Image
                    src="/images/web-services-mobile.png"
                    alt="App on a phone screen"
                    width={1920}
                    height={1280}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-title text-2xl uppercase text-[#0e0d0d] m-0 leading-tight">
                    Mobile
                  </h3>
                  <p className="font-body text-[#625b68] text-sm leading-relaxed mt-3 mb-0">
                    The same site and the same app, on a phone — booking,
                    clients and finance in your pocket.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal>
          <div className="bg-[#0e0d0d] rounded-[24px] p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8 shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
            <div className="flex-1">
              <h2 className="font-title text-4xl md:text-5xl uppercase text-white m-0 leading-[0.9]">
                Have a website
                <br />
                or app in mind?
              </h2>
              <p className="font-body text-white/70 text-lg leading-relaxed mt-4 mb-0 max-w-xl">
                Tell us what you need. We agree on scope and a fixed price in
                writing, then we build it — and the code is yours.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center justify-center border-[4px] border-white bg-shock text-base px-8 py-4 font-mono text-sm font-bold uppercase shadow-[4px_4px_0px_rgba(255,255,255,0.25)] hover:bg-transparent hover:text-white transition-all"
            >
              Start a project →
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
