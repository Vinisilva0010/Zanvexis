import WebServicesGallery from "@/app/components/sections/WebServicesGallery";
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

export default function WebServicesPage() {
  return (
    <main className="relative w-full min-h-screen bg-[#f9d3ea] overflow-hidden">
      {/* Soft blobs, Gemini Labs style */}
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#f7a8d8] opacity-60 blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -right-40 w-[560px] h-[560px] rounded-full bg-[#f9b8e0] opacity-50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-[#fbcfe8] opacity-60 blur-3xl pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-4 md:px-12 pt-32 pb-20">
        <header className="max-w-3xl mb-12">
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
        </header>

        <WebServicesGallery />
      </div>
    </main>
  );
}
