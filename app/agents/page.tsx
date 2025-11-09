import { Bot, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Agents() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col sm:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-cyber-purple mb-6">
            Agents Inteligentes Zanvexis
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            Revolucione a automação do seu negócio com agentes inteligentes feitos sob medida! Nossos agentes compreendem regras complexas, automatizam tarefas repetitivas, integram sistemas, atendem clientes e impulsionam suas vendas — tudo com inteligência artificial e tecnologia de ponta.
          </p>
          <ul className="list-disc pl-6 text-cyber-blue font-semibold mb-8 space-y-1">
            <li>Atendimento instantâneo 24h em WhatsApp, Instagram, sites e apps</li>
            <li>Qualificação de leads, agendas, prospecção e vendas</li>
            <li>Responde dúvidas, envia cobranças, executa tarefas automáticas</li>
            <li>Integra com ERPs, CRMs, gateways e qualquer sistema via API</li>
            <li>Personalidade ajustável — você escolhe: chatbot simples ou IA avançada</li>
            <li>Treinamento exclusivo com base nos processos do seu negócio</li>
            <li>Relatórios e insights automáticos de atendimentos</li>
          </ul>
          <Link href="/contato" className="inline-block bg-cyber-blue hover:bg-cyber-purple transition text-white rounded-lg font-bold px-8 py-4 text-lg mt-2">
            Quero um Agent Personalizado <ArrowRight className="inline ml-2" />
          </Link>
        </div>
        <div className="flex-1 max-w-lg mx-auto sm:mx-0">
          <Image
            src="/image/bg-agents2.png"
            alt="Agente Inteligente Zanvexis"
            className="rounded-xl shadow-2xl w-full object-cover"
            width={420}
            height={420}
            priority
          />
        </div>
      </section>

      {/* Dúvidas Frequentes (FAQ) */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-cyber-blue mb-5">Dúvidas Frequentes</h2>
        <div className="space-y-4">
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">O que é um Agent Inteligente na prática?</summary>
            <div className="text-gray-300 pt-2">
              É um robô digital que executa tarefas repetitivas, responde seus clientes e integra sistemas (ERP, CRM, API). Pode ser um atendente, vendedor, backoffice, cobrança, suporte técnico ou até um agente de marketing digital, tudo 100% configurado para o seu caso.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Posso usar em WhatsApp, site e Instagram?</summary>
            <div className="text-gray-300 pt-2">
              Sim! Os agents Zanvexis funcionam em WhatsApp, Instagram, Facebook Messenger, sites, sistemas internos e até telefone IP. Podemos integrar a diversos canais ao mesmo tempo.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">É possível personalizar totalmente?</summary>
            <div className="text-gray-300 pt-2">
              Sim, todo agent é treinado de acordo com os processos e linguagem da sua empresa. Fazemos desde fluxos simples até IA generativa! Você aprova cada passo, incluindo integrações e relatórios.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Quanto tempo para implantar?</summary>
            <div className="text-gray-300 pt-2">
              Em média, nossos agents levam de 5 a 15 dias úteis para entrar em operação, dependendo da complexidade. Automação simples pode ser ativada em menos de 72h!
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Minha ideia é muito específica. Vocês atendem?</summary>
            <div className="text-gray-300 pt-2">
              Nós adoramos desafios! Reuniões sem custo para entender sua demanda e criar agentes sob medida, seja em vendas, atendimento, cobrança, operacional ou integração para qualquer segmento.
            </div>
          </details>
        </div>
      </section>

      {/* Call-to-Action */}
      <div className="text-center mt-14">
        <Link href="/contato">
          <button className="bg-cyber-purple text-white px-10 py-4 rounded-xl text-xl font-bold shadow-md hover:bg-cyber-blue transition">
            FALE COM A ZANVEXIS SOBRE SEU AGENTE
          </button>
        </Link>
      </div>
    </main>
  );
}
