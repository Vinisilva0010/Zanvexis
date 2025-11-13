import { LayoutDashboard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Blockchain() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col sm:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-cyber-purple mb-6">
            Blockchain & Contratos Inteligentes
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            Desenvolvemos soluções blockchain sob medida, contratos inteligentes (smart contracts) auditáveis e integração segura de dados. Inove com Web3: crie tokens, ative automações digitalmente invioláveis e traga toda segurança e transparência para sua operação.
          </p>
          <ul className="list-disc pl-6 text-cyber-blue font-semibold mb-8 space-y-1">
            <li>Desenvolvimento de contratos inteligentes (Ethereum, Polygon, Solana e outras)</li>
            <li>Aplicações Web3 sob demanda: wallets, marketplaces, NFTs, DeFi, DAOs</li>
            <li>Criação e gestão de tokens utilitários e de governança</li>
            <li>Integração blockchain com sistemas tradicionais e APIs</li>
            <li>Time especializado em auditoria, segurança e código open-source</li>
            <li>Dashboards para acompanhamento de transações e métricas on-chain</li>
            <li>Deploy auditável, documentação técnica e suporte completo</li>
            <li>Inove com automação jurídica, processos e contratos autônomos</li>
          </ul>
          <Link href="/contato" className="inline-block bg-cyber-blue hover:bg-cyber-purple transition text-white rounded-lg font-bold px-8 py-4 text-lg mt-2">
            Quero Inovar com Blockchain <ArrowRight className="inline ml-2" />
          </Link>
        </div>
        <div className="flex-1 max-w-lg mx-auto sm:mx-0">
          <Image
            src="/image/bg-blockchain.png"
            alt="Soluções Blockchain Zanvexis"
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
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Posso criar meu próprio token ou NFT?</summary>
            <div className="text-gray-300 pt-2">
              Sim! Desenvolvemos tokens ERC20, 721, 1155 e outros padrões, customizando todas as regras conforme sua estratégia.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Os contratos inteligentes são auditados?</summary>
            <div className="text-gray-300 pt-2">
              Sim, seguimos melhores práticas de segurança, disponibilizamos código para auditoria externa e entregamos documentação.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Dá para integrar com sistema já existente?</summary>
            <div className="text-gray-300 pt-2">
              Nosso time integra blockchains públicas ou privadas a ERPs, CRMs, sites e qualquer outro sistema via API.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Atendem projetos empresariais e startups?</summary>
            <div className="text-gray-300 pt-2">
              Atendemos desde startups Web3 a corporações que buscam rastreabilidade, automação, novas formas de monetização ou transformação digital usando blockchain.
            </div>
          </details>
        </div>
      </section>

      {/* Call-to-Action */}
      <div className="text-center mt-14">
        <Link href="/contato">
          <button className="bg-cyber-purple text-white px-10 py-4 rounded-xl text-xl font-bold shadow-md hover:bg-cyber-blue transition">
            FALE SOBRE SEU PROJETO BLOCKCHAIN
          </button>
        </Link>
      </div>
    </main>
  );
}
