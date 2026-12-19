"use client";

import { useState } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

/*
 * FAQ / Base de Inteligência: serviços de maior demanda primeiro,
 * principais visíveis e o resto atrás de "ver mais" para não alongar o scroll.
 * Só serviços reais já oferecidos no site, sem preço, prazo ou promessa novos.
 */
const copy = {
  en: {
    kicker: "[ QUERY SYSTEM ]",
    titleA: "INTELLIGENCE",
    titleB: "BASE",
    more: "See more questions",
    less: "See fewer questions",
    faqs: [
      {
        q: "WHAT CAN AN AI AGENT DO FOR MY BUSINESS?",
        a: "We build autonomous AI agents that operate real workflows: trading logic, backend orchestration, monitoring and automation that would otherwise need a person watching a screen all day. Every agent is designed with the same security discipline we apply to on-chain systems: clear limits, supervision and a record of what it did.",
      },
      {
        q: "DO YOU AUDIT SMART CONTRACTS AND CRYPTO SYSTEMS?",
        a: "Yes. End-to-end security audits covering smart contracts, wallets, backend systems, frontend risks and incident response. A clean audit report means nothing if the rest of the stack is exposed, so we check the whole path the money travels, not only the contract.",
      },
      {
        q: "HOW DOES HIRING WORK? IS THE PRICE FIXED?",
        a: "Three steps, agreed in writing before work starts. You send the proposal through the contact page and every message gets a reply within 24 hours. Then we agree scope, schedule and fixed price in writing — no hourly billing, no unlimited consumption. During construction you follow progress, and at delivery you receive the finished system with documentation. The code is yours.",
      },
      {
        q: "WHAT DEFI PROTOCOL WORK DO YOU DO?",
        a: "Architecture and engineering for DeFi protocols, tokenomics and programmable financial systems, built to withstand real attack surfaces, not just theoretical ones. That includes the economic design and the contract logic that enforces it.",
      },
      {
        q: "WHAT BLOCKCHAIN INFRASTRUCTURE DO YOU BUILD FOR COMPANIES?",
        a: "Design and deployment of permissioned and public blockchain systems for businesses, including custody architecture, on-chain governance and integration with existing enterprise infrastructure.",
      },
      {
        q: "DO YOU BUILD TRADING BOTS?",
        a: "Yes. Low-latency algorithmic trading systems for Solana and other high-throughput chains, with risk management separated from execution. You can see our own public trend tool, Trend Pulse, working on this site before talking to us.",
      },
      {
        q: "WHAT IS THE MCP INSPECTOR?",
        a: "A free Zanvexis tool that inspects MCP servers that touch money, Solana first. Before an AI agent swaps, transfers or pays through an MCP, the inspector shows who holds the key, who signs, and whether there is a spend limit or human approval. It is a documentation-evidence scan updated daily, not a code audit — and unknown is never shown as safe.",
      },
      {
        q: "WHAT IS TREND PULSE? DOES IT GUARANTEE PROFIT?",
        a: "Trend Pulse is our daily trend tool, open for anyone to use: daily signals with trigger, stop and target, a live chart, notices and a crash gauge. It does not guarantee profit and crypto there is observation only. It shows the plan before the decision; the decision stays yours.",
      },
      {
        q: "WHAT OTHER SECURITY WORK DO YOU DO?",
        a: "Wallet and treasury security with multi-sig setup, signing policies and key management; backend and CI/CD hardening; frontend and domain protection against silent hijacks; and monitoring with incident-response playbooks built before an incident happens, not after.",
      },
      {
        q: "WHO OWNS THE CODE AT THE END?",
        a: "You do. Decisions are recorded with their versions, the system is delivered with documentation, and your code and your keys remain yours. A confidentiality agreement is available on request.",
      },
    ],
  },
  pt: {
    kicker: "[ SISTEMA DE CONSULTA ]",
    titleA: "BASE DE",
    titleB: "INTELIGÊNCIA",
    more: "Ver mais perguntas",
    less: "Ver menos perguntas",
    faqs: [
      {
        q: "O QUE UM AGENTE DE IA PODE FAZER PELA MINHA EMPRESA?",
        a: "Construímos agentes de IA autônomos que operam fluxos reais: lógica de trading, orquestração de backend, monitoramento e automação que, sem eles, precisaria de uma pessoa olhando a tela o dia inteiro. Todo agente nasce com a mesma disciplina de segurança dos sistemas on-chain: limite claro, supervisão e registro do que fez.",
      },
      {
        q: "VOCÊS AUDITAM SMART CONTRACTS E SISTEMAS DE CRIPTO?",
        a: "Sim. Auditorias de segurança de ponta a ponta cobrindo smart contracts, carteiras, sistemas de backend, riscos de frontend e resposta a incidentes. Um relatório de auditoria limpo não significa nada se o resto da stack estiver exposto, então conferimos o caminho inteiro que o dinheiro percorre, não só o contrato.",
      },
      {
        q: "COMO FUNCIONA A CONTRATAÇÃO? O PREÇO É FIXO?",
        a: "Três etapas, acordadas por escrito antes do início do trabalho. Você envia a proposta pela página de contato e todas as mensagens recebem resposta em até 24 horas. Depois combinamos escopo, cronograma e preço fixo por escrito — sem cobrança por hora, sem consumo ilimitado. Na construção você acompanha o progresso e, na entrega, recebe o sistema finalizado com a documentação. O código é seu.",
      },
      {
        q: "QUE TRABALHO DE PROTOCOLO DEFI VOCÊS FAZEM?",
        a: "Arquitetura e engenharia para protocolos DeFi, tokenomics e sistemas financeiros programáveis, construídos para resistir a superfícies de ataque reais, não apenas teóricas. Isso inclui o desenho econômico e a lógica dos contratos que faz esse desenho valer.",
      },
      {
        q: "QUE INFRAESTRUTURA BLOCKCHAIN VOCÊS CONSTROEM PARA EMPRESAS?",
        a: "Design e implantação de sistemas blockchain permissionados e públicos para empresas, incluindo arquitetura de custódia, governança on-chain e integração com a infraestrutura corporativa existente.",
      },
      {
        q: "VOCÊS FAZEM ROBÔS DE TRADING?",
        a: "Sim. Sistemas de trading algorítmico de baixa latência para Solana e outras chains de alto volume, com gestão de risco separada da execução. Você pode ver nossa ferramenta pública de tendência, o Pulso de Tendência, funcionando neste site antes de falar com a gente.",
      },
      {
        q: "O QUE É O FISCAL DE MCP?",
        a: "Uma ferramenta gratuita da Zanvexis que fiscaliza servidores MCP que mexem com dinheiro, Solana primeiro. Antes de um agente de IA trocar, transferir ou pagar por um MCP, o fiscal mostra quem segura a chave, quem assina e se existe limite de gasto ou aprovação humana. É uma varredura de evidência na documentação, atualizada todo dia, não uma auditoria de código — e desconhecido nunca aparece como seguro.",
      },
      {
        q: "O QUE É O PULSO DE TENDÊNCIA? GARANTE LUCRO?",
        a: "O Pulso de Tendência é nossa ferramenta diária de tendência, aberta para qualquer pessoa usar: sinais do dia com gatilho, stop e alvo, gráfico ao vivo, avisos e medidor de crash. Não garante lucro e a cripto ali é só observação. Ele mostra o plano antes da decisão; a decisão continua sua.",
      },
      {
        q: "QUE OUTROS TRABALHOS DE SEGURANÇA VOCÊS FAZEM?",
        a: "Segurança de carteira e tesouraria com multi-sig, políticas de assinatura e gestão de chaves; fortalecimento de backend e CI/CD; proteção de frontend e domínio contra sequestros silenciosos; e monitoramento com planos de resposta a incidentes feitos antes do incidente, não depois.",
      },
      {
        q: "DE QUEM É O CÓDIGO NO FINAL?",
        a: "Seu. As decisões são registradas com as respectivas versões, o sistema é entregue com documentação, e seu código e suas chaves permanecem seus. Acordo de confidencialidade disponível mediante solicitação.",
      },
    ],
  },
};

const VISIBLE_FIRST = 5;

export default function FaqSection() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const [openId, setOpenId] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? t.faqs : t.faqs.slice(0, VISIBLE_FIRST);

  // Schema para Google e IAs, sempre em inglês como o restante do SEO do site.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.en.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <section
      id="faq"
      data-no-translate
      className="relative w-full bg-base py-24 md:py-40 px-4 md:px-12 border-b-[4px] md:border-b-[8px] border-support z-20 scroll-mt-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
        <div className="w-full md:w-1/3 flex flex-col">
          <span className="font-mono text-shock text-sm uppercase tracking-widest mb-4">
            {t.kicker}
          </span>
          <h2 className="font-title text-[clamp(3rem,6vw,5rem)] leading-[0.85] tracking-tight uppercase text-text m-0 md:sticky md:top-32">
            {t.titleA} <br />
            <span
              className="text-[#0e0d0d]"
              style={{ WebkitTextStroke: "2px var(--color-support)" }}
            >
              {t.titleB}
            </span>
          </h2>
        </div>

        <div className="w-full md:w-2/3 flex flex-col">
          <div className="flex flex-col border-t-[6px] border-support">
            {visible.map((faq, i) => {
              const isOpen = openId === i;
              return (
                <div
                  key={faq.q}
                  className={`group border-b-[6px] transition-colors duration-200 motion-reduce:transition-none ${
                    isOpen ? "border-shock bg-identity" : "border-support bg-base hover:bg-identity/50"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="w-full flex items-center justify-between gap-4 p-6 md:p-8 text-left outline-none focus-visible:ring-2 focus-visible:ring-shock focus-visible:ring-inset"
                  >
                    <span className="flex items-center gap-6">
                      <span
                        className={`font-mono text-sm transition-colors motion-reduce:transition-none ${
                          isOpen ? "text-shock" : "text-support"
                        }`}
                      >
                        [Q{String(i + 1).padStart(2, "0")}]
                      </span>
                      <span
                        className={`font-title text-2xl md:text-3xl uppercase m-0 transition-colors motion-reduce:transition-none ${
                          isOpen ? "text-text" : "text-support group-hover:text-text"
                        }`}
                      >
                        {faq.q}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`relative w-6 h-6 shrink-0 flex items-center justify-center transition-transform duration-300 motion-reduce:transition-none ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    >
                      <span
                        className={`absolute w-full h-[4px] transition-colors motion-reduce:transition-none ${
                          isOpen ? "bg-shock" : "bg-support group-hover:bg-text"
                        }`}
                      />
                      <span
                        className={`absolute h-full w-[4px] transition-colors motion-reduce:transition-none ${
                          isOpen ? "bg-shock" : "bg-support group-hover:bg-text"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${i}`}
                    className={`overflow-hidden transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div
                      className="p-6 md:p-8 pt-0 font-body text-base md:text-lg font-semibold leading-relaxed"
                      style={{ color: "#F3F3F3" }}
                    >
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {t.faqs.length > VISIBLE_FIRST && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="mt-8 self-start border-[4px] border-white bg-shock text-base px-7 py-3.5 font-mono text-sm font-black uppercase shadow-[4px_4px_0px_#000000] hover:bg-white hover:-translate-y-1 active:translate-y-0 active:shadow-none transition-all motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-shock focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {showAll ? t.less : `${t.more} (+${t.faqs.length - VISIBLE_FIRST})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
