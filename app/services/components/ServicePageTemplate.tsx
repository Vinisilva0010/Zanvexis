"use client";

import Footer from "@/app/components/sections/Footer";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  image?: string;
}

export interface Capability {
  title: string;
  items: string[];
  image?: string;
}

export interface Application {
  title: string;
  description: string;
  image?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface RelatedService {
  title: string;
  slug: string;
  image?: string;
  description?: string;
}

export interface CaseStudy {
  title: string;
  description: string;
  link: string;
  image?: string;
  metric1Value?: string;
  metric1Label?: string;
  metric2Value?: string;
  metric2Label?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  image?: string;
}

export interface TechStackItem {
  category: string;
  technologies: string[];
}

export interface RelatedArticle {
  title: string;
  link: string;
  tag?: string;
  description?: string;
}

export interface ServicePageProps {
  h1: string;
  intro: string;
  heroImage: string;
  heroMetrics: { value: string; label: string }[];
  capabilities: Capability[];
  process: ProcessStep[];
  applications: Application[];
  techStack?: TechStackItem[];
  caseStudies?: CaseStudy[];
  testimonials?: Testimonial[];
  faq: FAQItem[];
  relatedServices: RelatedService[];
  relatedArticles?: RelatedArticle[];
  ctaText?: string;
  ctaLink?: string;
}

export default function ServicePageTemplate({
  h1,
  intro,
  heroImage,
  heroMetrics,
  capabilities,
  process,
  applications,
  techStack,
  caseStudies,
  testimonials,
  faq,
  relatedServices,
  relatedArticles,
  ctaText = "Talk to Our Team",
  ctaLink = "/contact",
}: ServicePageProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.05]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  const capabilityIcons = [
    <svg key="c0" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="square" strokeLinejoin="miter" d="M3 3v18h18M7 16l4-6 4 4 5-8" />
      <circle cx="7" cy="16" r="1.5" fill="currentColor" />
      <circle cx="11" cy="10" r="1.5" fill="currentColor" />
      <circle cx="15" cy="14" r="1.5" fill="currentColor" />
      <circle cx="20" cy="6" r="1.5" fill="currentColor" />
    </svg>,
    <svg key="c1" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <rect x="2" y="7" width="20" height="14" rx="1" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M2 12h20" />
      <path d="M9 16.5h6" />
    </svg>,
    <svg key="c2" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M12 2l8 4v6c0 5.25-3.5 10-8 11-4.5-1-8-5.75-8-11V6l8-4z" />
      <path d="M9 12l2 2 4-4" strokeLinecap="square" />
    </svg>,
    <svg key="c3" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 0 1 10 10M12 6a6 6 0 0 1 6 6M12 10a2 2 0 0 1 2 2" strokeLinecap="round" />
      <path d="M2 12h20M12 2v20" strokeDasharray="2 2" />
    </svg>,
    <svg key="c4" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>,
  ];

  const processIcons = [
    <svg key="p0" className="w-12 h-12 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="square" d="M12 3v4m0 10v4M3 12h4m10 0h4m-7-3l3 3-3 3" />
    </svg>,
    <svg key="p1" className="w-12 h-12 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path strokeLinecap="square" d="M10 6.5h4M6.5 10v4M17.5 10v4M10 17.5h4" />
    </svg>,
    <svg key="p2" className="w-12 h-12 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="square" strokeLinejoin="miter" d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>,
    <svg key="p3" className="w-12 h-12 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="square" d="M22 7l-8.5 8.5-5-5L2 17M16 7h6v6" />
    </svg>,
    <svg key="p4" className="w-12 h-12 text-black" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path strokeLinecap="square" d="M9 12l2 2 4-4" />
    </svg>,
  ];

  const applicationIcons = [
    <svg key="a0" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="square" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>,
    <svg key="a1" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="square" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>,
    <svg key="a2" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>,
    <svg key="a3" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>,
    <svg key="a4" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <polyline points="1 4 1 10 7 10" />
      <polyline points="23 20 23 14 17 14" />
      <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
    </svg>,
    <svg key="a5" className="w-10 h-10 text-[#8e8ef7]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>,
  ];

  return (
    <main ref={containerRef} className="w-full bg-[#18191a] text-[#f7f3f1] overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-24 overflow-hidden border-b-4 border-black">
        {/* Grid Background */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(142,142,247,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(142,142,247,0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        {/* Parallax Hero Background */}
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <Image
            src={heroImage}
            alt={h1}
            fill
            sizes="100vw"
            className="object-cover opacity-20"
            priority
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-10">
          <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 shadow-[4px_4px_0px_#000000]">
            <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
              [ ZANVEXIS // HIGH-PERFORMANCE INFRASTRUCTURE ]
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-title text-4xl sm:text-6xl md:text-8xl font-black uppercase leading-none tracking-tight text-[#f7f3f1]"
            style={{
              WebkitTextStroke: "2px #000000",
              textShadow: "6px 6px 0px #8e8ef7, 10px 10px 0px #000000",
            }}
          >
            {h1}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-sans text-base sm:text-xl font-bold max-w-3xl text-[#f7f3f1]/90 leading-relaxed bg-[#242628] border-2 border-black p-6 shadow-[6px_6px_0px_#000000]"
          >
            {intro}
          </motion.p>

          {/* Featured Hero Frame */}
          <motion.div
            initial={{ opacity: 0, y: 80, rotateX: 10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative w-full max-w-4xl h-[360px] sm:h-[480px] md:h-[540px] rounded-3xl overflow-hidden shadow-[12px_12px_0px_#8e8ef7] border-4 border-black bg-[#2b2d2f]"
          >
            <Image
              src={heroImage}
              alt={h1}
              fill
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Hero Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-6 w-full max-w-4xl"
          >
            {heroMetrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="flex flex-col items-center justify-center p-6 bg-[#f7f3f1] text-black border-4 border-black shadow-[6px_6px_0px_#8e8ef7] rounded-2xl"
              >
                <span className="font-title text-4xl sm:text-5xl font-black text-black">
                  {metric.value}
                </span>
                <span className="font-mono text-xs font-black uppercase tracking-widest text-[#56585a] mt-2 text-center">
                  {metric.label}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="pt-4"
          >
            <Link
              href={ctaLink}
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#8e8ef7] text-black font-mono text-sm sm:text-base font-black uppercase rounded-2xl border-4 border-black hover:bg-[#f7f3f1] hover:translate-x-1 hover:-translate-y-1 transition-all shadow-[8px_8px_0px_#000000]"
            >
              <span>{ctaText}</span>
              <span className="text-xl">→</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. CAPABILITIES */}
      <section className="relative w-full py-32 px-4 sm:px-6 bg-gradient-to-b from-[#f7f3f1] via-[#e8e7fc] to-[#f7f3f1] overflow-hidden border-b-4 border-black">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(142,142,247,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(142,142,247,0.3)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto mb-20 text-center">
          <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
            <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
              [ TECHNICAL SPECIFICATIONS // CORE CAPABILITIES ]
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-black"
            style={{
              WebkitTextStroke: "2px #000000",
              textShadow: "4px 4px 0px #8e8ef7, 8px 8px 0px rgba(0,0,0,0.15)",
            }}
          >
            Core Capabilities
          </motion.h2>
        </div>

        {/* Carousel */}
        <div className="relative z-10 w-full overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 w-[200%] px-10"
          >
            {[...capabilities, ...capabilities].map((cap, i) => {
              const selectedIcon = capabilityIcons[i % capabilityIcons.length];
              return (
                <div
                  key={i}
                  className="flex-shrink-0 w-[380px] sm:w-[420px] p-8 rounded-3xl bg-white text-black border-4 border-black shadow-[8px_8px_0px_#8e8ef7] flex flex-col justify-between"
                >
                  <div>
                    {cap.image ? (
                      <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6 border-2 border-black">
                        <Image
                          src={cap.image}
                          alt={cap.title}
                          fill
                          sizes="400px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-black/10">
                        <div className="w-16 h-16 rounded-2xl bg-black border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_#8e8ef7]">
                          {selectedIcon}
                        </div>
                        <span className="font-mono text-xs font-black px-3 py-1 bg-[#8e8ef7] text-black border-2 border-black uppercase tracking-wider">
                          CAP_0{(i % capabilities.length) + 1}
                        </span>
                      </div>
                    )}

                    <h3 className="font-title text-2xl font-black uppercase mb-4 text-black tracking-tight">
                      {cap.title}
                    </h3>

                    <ul className="flex flex-col gap-3">
                      {cap.items.map((item, j) => (
                        <li key={j} className="font-mono text-xs sm:text-sm font-bold text-[#454749] flex items-start gap-3">
                          <span className="text-[#8e8ef7] text-lg leading-none mt-[-2px]">■</span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 3. PROCESS */}
      <section className="relative w-full py-32 px-4 sm:px-6 bg-[#2b2d2f] border-b-4 border-black overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(142,142,247,0.25)_1px,transparent_1px),linear-gradient(90deg,rgba(142,142,247,0.25)_1px,transparent_1px)] bg-[size:48px_48px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
              <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                [ EXECUTION PIPELINE // OPERATIONAL WORKFLOW ]
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-[#f7f3f1]"
              style={{
                WebkitTextStroke: "2px #000000",
                textShadow: "5px 5px 0px #8e8ef7, 9px 9px 0px #000000",
              }}
            >
              How It Works
            </motion.h2>
          </div>

          <div className="flex flex-col gap-20">
            {process.map((step, i) => {
              const selectedIcon = processIcons[i % processIcons.length];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row gap-10 lg:gap-14 items-center ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="relative w-full md:w-1/2 h-64 sm:h-72 lg:h-80 rounded-3xl overflow-hidden border-4 border-black bg-[#f7f3f1] shadow-[10px_10px_0px_#8e8ef7] flex flex-col justify-between p-6 sm:p-8">
                    {step.image ? (
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover"
                      />
                    ) : (
                      <>
                        <div className="flex items-center justify-between w-full border-b-2 border-black/15 pb-4">
                          <span className="font-mono text-xs font-black uppercase text-black bg-[#8e8ef7] px-3 py-1 border-2 border-black">
                            STAGE_SEQ // 0{step.step}
                          </span>
                          <span className="font-mono text-[11px] font-bold uppercase text-[#56585a]">
                            STATUS: OPERATIONAL
                          </span>
                        </div>

                        <div className="flex items-center justify-center my-auto">
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#8e8ef7] border-[3px] border-black flex items-center justify-center shadow-[6px_6px_0px_#000000]">
                            {selectedIcon}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-black font-mono text-xs font-black uppercase tracking-wider pt-3 border-t-2 border-black/15">
                          <span>[ ZANVEXIS_PIPELINE ]</span>
                          <span className="text-[#8e8ef7] bg-black px-2 py-0.5 text-[10px]">
                            VERIFIED
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="w-full md:w-1/2 flex flex-col justify-center">
                    <div className="flex items-baseline gap-4 mb-3">
                      <span
                        className="font-title text-6xl sm:text-7xl lg:text-8xl font-black leading-none text-[#8e8ef7]"
                        style={{
                          WebkitTextStroke: "2px #000000",
                          textShadow: "4px 4px 0px #000000",
                        }}
                      >
                        0{step.step}
                      </span>
                      <span className="font-mono text-xs font-black uppercase tracking-widest text-[#f7f3f1] bg-[#56585a] px-3 py-1 border border-black">
                        CORE DIRECTIVE
                      </span>
                    </div>

                    <h3 className="font-title text-2xl sm:text-3xl font-black uppercase mb-4 text-[#f7f3f1] tracking-tight">
                      {step.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-base font-bold text-[#f7f3f1]/90 leading-relaxed bg-[#383a3c] border-2 border-black p-5 shadow-[5px_5px_0px_#000000]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. APPLICATIONS */}
      <section className="relative w-full py-32 px-4 sm:px-6 bg-gradient-to-b from-[#e3e1fc] via-[#f7f3f1] to-[#e3e1fc] overflow-hidden border-b-4 border-black">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
          <div className="absolute inset-0 bg-[radial-gradient(#8e8ef7_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto mb-20 text-center">
          <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
            <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
              [ TARGET ARCHITECTURES // PRODUCTION ENVIRONMENTS ]
            </span>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-black"
            style={{
              WebkitTextStroke: "2px #000000",
              textShadow: "4px 4px 0px #8e8ef7, 8px 8px 0px rgba(0,0,0,0.15)",
            }}
          >
            Target Scenarios
          </motion.h2>
        </div>

        <div className="relative z-10 w-full overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 w-[200%] px-10"
          >
            {[...applications, ...applications].map((app, i) => {
              const selectedIcon = applicationIcons[i % applicationIcons.length];
              return (
                <div
                  key={i}
                  className="flex-shrink-0 w-80 p-8 rounded-[48px] bg-white text-black border-4 border-black shadow-[8px_8px_0px_#8e8ef7] flex flex-col items-center text-center justify-between"
                >
                  <div className="w-28 h-28 rounded-full bg-black border-4 border-[#8e8ef7] flex items-center justify-center mb-6 shadow-[4px_4px_0px_#000000] flex-shrink-0">
                    {selectedIcon}
                  </div>

                  <div className="flex-1 flex flex-col justify-center">
                    <span className="font-mono text-[10px] font-black uppercase tracking-widest text-[#8e8ef7] bg-black px-2.5 py-0.5 rounded-full mb-3 self-center">
                      USE_CASE // 0{(i % applications.length) + 1}
                    </span>
                    <h3 className="font-title text-xl font-black uppercase mb-3 text-black tracking-tight leading-tight">
                      {app.title}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#56585a] leading-relaxed">
                      {app.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 5. TECH STACK */}
      {techStack && techStack.length > 0 && (
        <section className="relative w-full py-32 px-4 sm:px-6 bg-gradient-to-b from-[#18191a] via-[#242628] to-[#18191a] border-b-4 border-black overflow-hidden">
          <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(142,142,247,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(142,142,247,0.3)_1px,transparent_1px)] bg-[size:36px_36px]" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
                <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                  [ ECOSYSTEM & TOOLING // PRODUCTION STACK ]
                </span>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-[#f7f3f1]"
                style={{
                  WebkitTextStroke: "2px #000000",
                  textShadow: "5px 5px 0px #8e8ef7, 9px 9px 0px #000000",
                }}
              >
                Tech Stack
              </motion.h2>
            </div>

            <div className="relative max-w-5xl mx-auto perspective-[1000px]">
              <div className="relative p-6 sm:p-10 rounded-[32px] bg-[#2b2d2f] border-[5px] border-black shadow-[12px_12px_0px_#8e8ef7,12px_24px_40px_rgba(0,0,0,0.9)]">
                <div className="flex items-center justify-between pb-6 mb-6 border-b-2 border-black/40">
                  <div className="flex items-center gap-3">
                    <span className="w-3.5 h-3.5 rounded-full bg-[#8e8ef7] border-2 border-black shadow-[0_0_10px_#8e8ef7] animate-pulse" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#f7f3f1] border-2 border-black" />
                    <span className="font-mono text-[11px] font-black uppercase text-[#f7f3f1] tracking-widest pl-2">
                      CORE_ENGINE // ACTIVE
                    </span>
                  </div>
                  <div className="font-mono text-[10px] font-black uppercase px-3 py-1 bg-black text-[#8e8ef7] border border-black/60 rounded">
                    PRODUCTION_READY
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4">
                  {techStack.flatMap((stack, i) =>
                    stack.technologies.map((tech, j) => (
                      <motion.div
                        key={`${i}-${j}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: (i * stack.technologies.length + j) * 0.02,
                        }}
                        whileHover={{
                          y: -4,
                          boxShadow: "0 10px 0px #8e8ef7, 0 15px 25px rgba(0,0,0,0.6)",
                        }}
                        whileTap={{ y: 3, scale: 0.96 }}
                        className="relative p-3 sm:p-4 rounded-xl bg-[#f7f3f1] text-black border-2 border-black border-b-[6px] border-b-black flex flex-col items-center justify-between gap-2 transition-all cursor-pointer select-none"
                      >
                        <span className="font-mono text-xs sm:text-sm font-black text-black tracking-tight text-center leading-tight">
                          {tech}
                        </span>
                        <span className="font-mono text-[8px] sm:text-[9px] font-black uppercase px-2 py-0.5 bg-black text-[#8e8ef7] rounded border border-black tracking-wider">
                          {stack.category}
                        </span>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              <div className="relative -mt-2 mx-auto w-[94%] h-7 bg-[#141517] border-[4px] border-black border-t-0 rounded-b-2xl shadow-[0_12px_0px_#000000] flex items-center justify-center">
                <div className="w-24 h-1 bg-[#8e8ef7]/40 rounded-full" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. CASE STUDIES */}
      {caseStudies && caseStudies.length > 0 && (
        <section className="relative w-full py-32 px-4 sm:px-6 bg-[#1e2022] border-b-4 border-black overflow-hidden">
          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
                <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                  [ PROVEN DELIVERIES // BENCHMARKS ]
                </span>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-[#f7f3f1]"
                style={{
                  WebkitTextStroke: "2px #000000",
                  textShadow: "5px 5px 0px #8e8ef7, 9px 9px 0px #000000",
                }}
              >
                Case Studies
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {caseStudies.map((study, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="p-8 sm:p-10 rounded-3xl bg-[#f7f3f1] text-black border-4 border-black shadow-[10px_10px_0px_#8e8ef7] flex flex-col justify-between"
                >
                  <div>
                    {study.image && (
                      <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border-2 border-black">
                        <Image
                          src={study.image}
                          alt={study.title}
                          fill
                          sizes="500px"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-black/15">
                      <span className="font-mono text-xs font-black uppercase text-black bg-[#8e8ef7] px-3 py-1 border-2 border-black">
                        CASE // 0{i + 1}
                      </span>
                      <span className="font-mono text-xs font-bold uppercase text-[#56585a]">
                        PRODUCTION VERIFIED
                      </span>
                    </div>

                    <h3 className="font-title text-2xl sm:text-3xl font-black uppercase mb-4 text-black tracking-tight">
                      {study.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-base font-bold text-[#454749] mb-8 leading-relaxed">
                      {study.description}
                    </p>

                    {(study.metric1Value || study.metric2Value) && (
                      <div className="grid grid-cols-2 gap-4 p-5 bg-[#e5e4fb] border-2 border-black rounded-2xl mb-8">
                        {study.metric1Value && (
                          <div className="flex flex-col">
                            <span className="font-title text-2xl sm:text-3xl font-black text-black">
                              {study.metric1Value}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-[#56585a] uppercase mt-1">
                              {study.metric1Label || "Primary Metric"}
                            </span>
                          </div>
                        )}
                        {study.metric2Value && (
                          <div className="flex flex-col border-l-2 border-black/20 pl-4">
                            <span className="font-title text-2xl sm:text-3xl font-black text-[#8e8ef7]" style={{ WebkitTextStroke: "1px #000000" }}>
                              {study.metric2Value}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-[#56585a] uppercase mt-1">
                              {study.metric2Label || "Efficiency Gain"}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <Link
                    href={study.link}
                    className="inline-flex items-center justify-between w-full font-mono text-xs sm:text-sm font-black uppercase bg-black text-[#f7f3f1] hover:bg-[#8e8ef7] hover:text-black border-2 border-black px-6 py-3.5 rounded-xl transition-all shadow-[4px_4px_0px_#8e8ef7]"
                  >
                    <span>View Case Study</span>
                    <span>→</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. TESTIMONIALS */}
      {testimonials && testimonials.length > 0 && (
        <section className="relative w-full py-32 px-4 sm:px-6 bg-[#f7f3f1] border-b-4 border-black overflow-hidden">
          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
                <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                  [ VERIFIED REVIEWS // CLIENT ENDORSEMENTS ]
                </span>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-black"
                style={{
                  WebkitTextStroke: "2px #000000",
                  textShadow: "4px 4px 0px #8e8ef7, 8px 8px 0px rgba(0,0,0,0.15)",
                }}
              >
                What Our Clients Say
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="p-8 sm:p-10 rounded-3xl bg-white text-black border-4 border-black shadow-[10px_10px_0px_#000000] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="w-4 h-4 bg-[#8e8ef7] border-2 border-black rotate-45" />
                      <span className="font-mono text-xs font-black uppercase text-black tracking-widest">
                        VERIFIED REVIEW // 0{i + 1}
                      </span>
                    </div>

                    <p className="font-sans text-base sm:text-lg font-bold text-gray-900 mb-8 leading-relaxed pl-4 border-l-4 border-[#8e8ef7]">
                      "{testimonial.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-4 pt-6 border-t-2 border-black/10">
                    {testimonial.image ? (
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-black flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.author}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-black text-[#8e8ef7] border-2 border-black flex items-center justify-center font-mono font-black text-lg flex-shrink-0 shadow-[2px_2px_0px_#8e8ef7]">
                        #
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="font-title text-base font-black uppercase text-black">
                        {testimonial.author}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#56585a]">
                        {testimonial.role} · {testimonial.company}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. FAQ */}
      <section className="relative w-full py-32 px-4 sm:px-6 bg-[#18191a] border-b-4 border-black">
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
              <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                [ TECHNICAL CLARIFICATIONS // FAQ ]
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-[#f7f3f1]"
              style={{
                WebkitTextStroke: "2px #000000",
                textShadow: "5px 5px 0px #8e8ef7, 9px 9px 0px #000000",
              }}
            >
              Frequently Asked Questions
            </motion.h2>
          </div>

          <div className="flex flex-col gap-6">
            {faq.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="p-6 sm:p-8 rounded-2xl bg-[#f7f3f1] text-black border-4 border-black shadow-[8px_8px_0px_#8e8ef7]"
              >
                <h3 className="font-title text-xl font-black uppercase mb-4 text-black flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-black text-[#8e8ef7] border border-black flex items-center justify-center font-mono text-xs font-black flex-shrink-0 mt-0.5 shadow-[2px_2px_0px_#8e8ef7]">
                    Q
                  </span>
                  <span className="leading-snug">{item.question}</span>
                </h3>
                <p className="font-mono text-xs sm:text-sm font-bold text-[#454749] leading-relaxed pl-10">
                  {item.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RELATED ARTICLES */}
      {relatedArticles && relatedArticles.length > 0 && (
        <section className="relative w-full py-32 px-4 sm:px-6 bg-[#242628] border-b-4 border-black">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
                <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                  [ TECHNICAL INSIGHTS // ENGINEERING BLOG ]
                </span>
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="font-title text-4xl sm:text-6xl font-black uppercase text-center text-[#f7f3f1]"
                style={{
                  WebkitTextStroke: "2px #000000",
                  textShadow: "5px 5px 0px #8e8ef7, 9px 9px 0px #000000",
                }}
              >
                Related Content
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((article, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-[#f7f3f1] text-black border-4 border-black shadow-[8px_8px_0px_#8e8ef7] flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono text-[10px] font-black uppercase px-3 py-1 bg-black text-[#8e8ef7] border border-black rounded inline-block mb-4">
                      {article.tag || "ENGINEERING"}
                    </span>
                    <h3 className="font-title text-lg font-black uppercase mb-4 text-black">
                      {article.title}
                    </h3>
                    {article.description && (
                      <p className="font-mono text-xs font-bold text-[#56585a] leading-relaxed mb-6">
                        {article.description}
                      </p>
                    )}
                  </div>
                  <Link
                    href={article.link}
                    className="text-black font-mono font-black text-xs uppercase hover:text-[#8e8ef7] inline-flex items-center gap-2 pt-4 border-t-2 border-black/10"
                  >
                    <span>Read Full Article</span>
                    <span>→</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. RELATED SERVICES */}
      <section className="relative w-full py-32 px-4 sm:px-6 bg-[#f7f3f1] border-b-4 border-black">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block border-[3px] border-black bg-[#8e8ef7] px-4 py-1 mb-4 shadow-[4px_4px_0px_#000000]">
              <span className="font-mono text-xs font-black text-black uppercase tracking-widest">
                [ ECOSYSTEM // RELATED SERVICES ]
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-title font-black text-4xl sm:text-6xl md:text-7xl uppercase text-black"
              style={{
                WebkitTextStroke: "2px #000000",
                textShadow: "4px 4px 0px #8e8ef7, 8px 8px 0px rgba(0,0,0,0.15)",
              }}
            >
              Related Services
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {relatedServices.map((rs, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex flex-col justify-between rounded-3xl bg-white border-4 border-black shadow-[10px_10px_0px_#000000] hover:shadow-[10px_10px_0px_#8e8ef7] transition-all overflow-hidden"
              >
                <div>
                  <div className="relative w-full h-56 sm:h-64 bg-[#2b2d2f] border-b-4 border-black flex items-center justify-center overflow-hidden">
                    {rs.image ? (
                      <Image
                        src={rs.image}
                        alt={rs.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-2xl bg-[#8e8ef7] border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_#000000]">
                        <span className="font-title text-3xl font-black text-black">
                          0{i + 1}
                        </span>
                      </div>
                    )}

                    <span className="absolute top-4 left-4 font-mono text-[10px] font-black uppercase tracking-widest px-3 py-1 bg-black text-[#8e8ef7] border border-black rounded z-10">
                      SERVICE // 0{i + 1}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="font-title text-2xl font-black uppercase mb-3 text-black tracking-tight leading-tight group-hover:text-[#8e8ef7] transition-colors">
                      {rs.title}
                    </h3>
                    <p className="font-mono text-xs font-bold text-[#56585a] leading-relaxed line-clamp-3">
                      {rs.description ||
                        "High-performance software engineering, scalable architectures, and production-grade integrations for institutional clients."}
                    </p>
                  </div>
                </div>

                <div className="p-6 sm:p-8 pt-0">
                  <Link
                    href={rs.slug}
                    className="inline-flex items-center justify-between w-full font-mono text-xs font-black uppercase bg-[#8e8ef7] text-black border-2 border-black px-5 py-3.5 rounded-xl shadow-[4px_4px_0px_#000000] group-hover:bg-black group-hover:text-[#f7f3f1] group-hover:shadow-none transition-all"
                  >
                    <span>Explore Service</span>
                    <span className="text-base">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}