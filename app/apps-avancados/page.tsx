import { LayoutDashboard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AppsAvancados() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col sm:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-cyber-purple mb-6">
            Apps Avançados Zanvexis
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            Aplicativos multiplataforma de alta performance com UX otimizada, integrações completas e tecnologia moderna. Desenvolvimento focado em escala para transformar negócios de qualquer segmento, com experiência premium no mobile, web e desktop!
          </p>
          <ul className="list-disc pl-6 text-cyber-blue font-semibold mb-8 space-y-1">
            <li>Apps Android, iOS, Web e Desktop com código moderno</li>
            <li>Experiência do usuário (UX/UI) premiada e fluida</li>
            <li>Integração com APIs, ERPs, sistemas legados, IA e IoT</li>
            <li>Notificações push, autenticação segura e analytics em tempo real</li>
            <li>Painel administrativo para gestão total do app</li>
            <li>Customização completa: branding, fluxo, funcionalidades</li>
            <li>Entrega ágil, documentação completa e suporte contínuo</li>
            <li>Pronto para escalar: desde MVPs até grandes operações</li>
          </ul>
          <Link href="/contato" className="inline-block bg-cyber-blue hover:bg-cyber-purple transition text-white rounded-lg font-bold px-8 py-4 text-lg mt-2">
            Quero meu App Avançado <ArrowRight className="inline ml-2" />
          </Link>
        </div>
        <div className="flex-1 max-w-lg mx-auto sm:mx-0">
          <Image
            src="/image/bg-apps-avancados.png"
            alt="Apps Avançados Zanvexis"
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
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Atendem projetos de qualquer porte?</summary>
            <div className="text-gray-300 pt-2">
              Sim! Do MVP ao aplicativo robusto, entregamos soluções adequadas a cada fase do seu negócio.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">O app já vem pronto para integrar sistemas?</summary>
            <div className="text-gray-300 pt-2">
              Sim. Integramos com APIs, bancos de dados, ERPs, CRM, IoT e qualquer tecnologia do seu ecossistema.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Tem suporte e manutenção?</summary>
            <div className="text-gray-300 pt-2">
              Você conta com suporte técnico, atualizações, monitoramento e evolução contínua da sua aplicação.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Consigo publicar na Google Play e App Store?</summary>
            <div className="text-gray-300 pt-2">
              Preparamos, publicamos e damos todo o suporte para lançar seu app nas principais lojas digitais.
            </div>
          </details>
        </div>
      </section>

      {/* Call-to-Action */}
      <div className="text-center mt-14">
        <Link href="/contato">
          <button className="bg-cyber-purple text-white px-10 py-4 rounded-xl text-xl font-bold shadow-md hover:bg-cyber-blue transition">
            CRIE SEU APP COM A ZANVEXIS
          </button>
        </Link>
      </div>
    </main>
  );
}
