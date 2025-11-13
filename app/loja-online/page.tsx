import { LayoutDashboard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function LojasOnline() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col sm:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-cyber-purple mb-6">
            Lojas Online & E-commerce Zanvexis
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            Tenha sua loja virtual pronta para vender 24h por dia com tecnologia, automação e design de ponta! A Zanvexis desenvolve e-commerces otimizados para conversão, com gestão total, integrações, métodos de pagamento modernos e experiência de compra sem complicação.
          </p>
          <ul className="list-disc pl-6 text-cyber-blue font-semibold mb-8 space-y-1">
            <li>Layouts personalizados e responsivos</li>
            <li>Painel administrativo intuitivo para gestão de produtos, pedidos e clientes</li>
            <li>Integração com gateways de pagamento, ERPs e plataformas de entrega</li>
            <li>Ferramentas de marketing, cupons, automação de e-mails e recuperação de carrinho</li>
            <li>SEO avançado para maior alcance e vendas</li>
            <li>Vendas por múltiplos canais: WhatsApp, Instagram Shopping, Google Shopping e mais</li>
            <li>Automação de estoque e relatórios inteligentes</li>
            <li>Segurança, performance e suporte especializado Zanvexis</li>
          </ul>
          <Link href="/contato" className="inline-block bg-cyber-blue hover:bg-cyber-purple transition text-white rounded-lg font-bold px-8 py-4 text-lg mt-2">
            Quero Minha Loja Online <ArrowRight className="inline ml-2" />
          </Link>
        </div>
        <div className="flex-1 max-w-lg mx-auto sm:mx-0">
          <Image
            src="/image/bg-loja-online.png"
            alt="Loja Online Zanvexis"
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
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Consigo vender em todo o Brasil?</summary>
            <div className="text-gray-300 pt-2">
              Sim. Sua loja suporta vendas nacionais e pode ser integrada com soluções de envio, cálculo de frete e diversos meios de pagamento.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Posso vender pelo WhatsApp e outras redes?</summary>
            <div className="text-gray-300 pt-2">
              Sim, conectamos sua loja a múltiplos canais para aumentar as vendas e facilitar a experiência do seu cliente.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Dá para começar simples e depois crescer?</summary>
            <div className="text-gray-300 pt-2">
              Com certeza! Começamos com o que é essencial e sua loja pode evoluir com novas funcionalidades, integrações e design sempre que precisar.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">A loja já vem preparada para SEO e alta performance?</summary>
            <div className="text-gray-300 pt-2">
              Sim, desenvolvemos com as melhores práticas de SEO, carregamento rápido, segurança e facilidade para você se destacar no digital.
            </div>
          </details>
        </div>
      </section>

       {/* Call-to-Action */}
      <div className="text-center mt-14">
        <Link href="/contato">
          <button className="bg-cyber-purple text-white px-10 py-4 rounded-xl text-xl font-bold shadow-md hover:bg-cyber-blue transition">
            VENDA ONLINE COM A ZANVEXIS
          </button>
        </Link>
      </div>
    </main>
  );
}
