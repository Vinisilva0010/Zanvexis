import { LayoutDashboard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function SaaS() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col sm:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-cyber-purple mb-6">
            SaaS Customizados Zanvexis
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            Crie sua própria plataforma SaaS (Software as a Service) e inove de verdade! Desenvolvemos sistemas escaláveis, modernos e totalmente sob medida para o seu segmento — academias, delivery, marketplaces, consultorias, saúde, gestão empresarial e muito mais.
          </p>
          <ul className="list-disc pl-6 text-cyber-blue font-semibold mb-8 space-y-1">
            <li>Painel administrativo intuitivo e seguro</li>
            <li>Multiusuário, multitenancy e gestão por permissões</li>
            <li>Dashboards, relatórios, automações e integrações nativas</li>
            <li>Módulos: financeiro, CRM, estoque, ERP, marketing, chatbots</li>
            <li>Hospedagem em nuvem, escala automática e suporte total</li>
            <li>Design responsivo, rápido e customizável</li>
            <li>Entrega ágil: MVP em 4 semanas, evolução constante</li>
            <li>Exporte, monetize e transforme sua operação em um SaaS de sucesso!</li>
          </ul>
          <Link href="/contato" className="inline-block bg-cyber-blue hover:bg-cyber-purple transition text-white rounded-lg font-bold px-8 py-4 text-lg mt-2">
            Quero minha Plataforma SaaS <ArrowRight className="inline ml-2" />
          </Link>
        </div>
        <div className="flex-1 max-w-lg mx-auto sm:mx-0">
          <Image
            src="/image/bg-saas2.png"
            alt="Plataforma SaaS Zanvexis"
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
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">O que diferencia um SaaS Zanvexis dos prontos?</summary>
            <div className="text-gray-300 pt-2">
              São plataformas 100% pensadas para sua operação. Cada processo, tela e regra é desenhada para você vender mais, operar com agilidade e escalar. Integramos com qualquer API de mercado e evoluímos conforme sua necessidade crescer.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Faço o que quiser ou tem limitação?</summary>
            <div className="text-gray-300 pt-2">
              Limite é sua ideia! Você define: regras, módulos, integrações, visual, permissões e muito mais. Nosso time vai do design ao deploy e manutenção.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Minha ideia é de SaaS para clientes finais, é possível?</summary>
            <div className="text-gray-300 pt-2">
              Sim! Fazemos SaaS B2B, B2C ou modelos mistos. Você pode criar desde sistemas para setores internos até plataformas para centenas de clientes externos, com área de planos para assinatura e até gateway de pagamentos.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Preciso me preocupar com a escala e segurança?</summary>
            <div className="text-gray-300 pt-2">
              Não! Sua plataforma nasce preparada: cloud secure, backups automáticos, criptografia, sistema antifraude e performance máxima.
            </div>
          </details>
        </div>
      </section>

      {/* Call-to-Action */}
      <div className="text-center mt-14">
        <Link href="/contato">
          <button className="bg-cyber-purple text-white px-10 py-4 rounded-xl text-xl font-bold shadow-md hover:bg-cyber-blue transition">
            DEIXE SUA IDEIA DE SAAS COM A ZANVEXIS
          </button>
        </Link>
      </div>
    </main>
  );
}
