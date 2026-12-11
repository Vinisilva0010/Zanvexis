import type { Metadata } from "next";
import Footer from "@/app/components/sections/Footer";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/jsonld";
import JsonLd from "@/app/components/JsonLd";
import ContactForm from "./ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact: Hire Zanvexis for Your Project",
  description:
    "Request a quote for trading bots, crypto security, smart contract audits, AI automation, dApps, or web development. Replies within 24 hours.",
  path: "/contact",
});

export default function ContactTerminal() {
  return (
    <div className="flex flex-col min-h-screen bg-base">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <main className="flex-grow pt-32 pb-20 px-4 md:px-12 z-20 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="flex flex-col justify-start">
            <h1 
              className="font-title text-5xl md:text-7xl uppercase text-text leading-none mb-6" 
              style={{ textShadow: '4px 4px 0px var(--color-shock)' }}
            >
              SECURE
              <br />TERMINAL
            </h1>
           <p className="font-mono text-support text-sm uppercase leading-relaxed max-w-md mb-12">
            Use this page to request freelance work, technical consulting, custom bots, dApps,
            backend security improvements, or premium websites. Brief project details help me
            review the scope and reply with the best next step.
          </p>

            <div className="border-l-[4px] border-shock pl-6 flex flex-col gap-6">
              <div>
                <span className="font-mono text-[10px] text-support uppercase block mb-1">DIRECT MAIL</span>
                <span className="font-mono text-lg text-text font-bold">ZANVEXISTECH@GMAIL.COM</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-support uppercase block mb-1">RESPONSE TIME (SLA)</span>
                <span className="font-mono text-lg text-text font-bold">{"<"} 24 HOURS</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-support uppercase block mb-1">PGP PUBLIC KEY</span>
                <span className="font-mono text-xs text-shock break-all">
                  3F4B 92A1 08C7 5E6D ... [REQUEST FOR FULL KEY]
                </span>
              </div>
            </div>
          </div>

          <ContactForm />

        </div>
      </main>
      
      <Footer />
    </div>
  );
}