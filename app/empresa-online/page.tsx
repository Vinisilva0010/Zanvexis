import { LayoutDashboard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CriacaoEmpresasOnline() {
  return (
    <main className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <section className="mb-16 flex flex-col sm:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl lg:text-5xl font-cyber font-bold text-cyber-purple mb-6">
            Criação de Empresas Online
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl">
            A Zanvexis oferece o serviço especializado de criação de empresas online, do zero: abertura, formalização, plataformas digitais, estrutura jurídica, fiscal e operacional. Ideal para empreendedores, startups, negócios digitais e projetos inovadores.
          </p>
          <ul className="list-disc pl-6 text-cyber-blue font-semibold mb-8 space-y-1">
            <li>Abertura de empresa 100% online: documentação, registro e CNPJ</li>
            <li>Consultoria digital para modelos de negócio e estruturação do projeto</li>
            <li>Plataformas exclusivas: site, área administrativa, sistemas integrados</li>
            <li>Automação de processos fiscais, emissão de notas, contratos eletrônicos</li>
            <li>Dashboard para acompanhamento do andamento</li>
            <li>Suporte especializado jurídico, contábil e operacional (parceiros)</li>
            <li>Pacotes para startups, MEIs, Ltdas, e negócios digitais em geral</li>
            <li>Agilidade e segurança 100% Zanvexis</li>
          </ul>
          <Link href="/contato" className="inline-block bg-cyber-blue hover:bg-cyber-purple transition text-white rounded-lg font-bold px-8 py-4 text-lg mt-2">
            Quero Criar Minha Empresa Online <ArrowRight className="inline ml-2" />
          </Link>
        </div>
        <div className="flex-1 max-w-lg mx-auto sm:mx-0">
          <Image
            src="/image/bg-criacao-empresas.png"
            alt="Criação Empresas Online Zanvexis"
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
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Posso abrir qualquer tipo de empresa?</summary>
            <div className="text-gray-300 pt-2">
              Sim, criamos desde MEIs, Ltdas, startups digitais, consultorias, até plataformas SaaS completas.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Quais diferenciais do online?</summary>
            <div className="text-gray-300 pt-2">
              Abertura ágil, acompanhamento digital, automação de documentação e já integração com sistemas para operar imediatamente.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-purple rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-purple group-open:underline">Além de abrir empresa, vocês fazem o site?</summary>
            <div className="text-gray-300 pt-2">
              Sim! Oferecemos pacotes completos que incluem website, sistemas administrativos, fluxo de vendas, e integração total.
            </div>
          </details>
          <details className="group bg-dark-surface/50 border-l-4 border-cyber-blue rounded-lg p-4 transition-all">
            <summary className="cursor-pointer font-semibold text-cyber-blue group-open:underline">Preciso ter conhecimento jurídico ou contábil?</summary>
            <div className="text-gray-300 pt-2">
              Não! Cuidamos do processo burocrático e indicamos parceiros certificados para consultoria jurídica, fiscal e contábil.
            </div>
          </details>
        </div>
      </section>

      {/* Call-to-Action */}
      <div className="text-center mt-14">
        <Link href="/contato">
          <button className="bg-cyber-purple text-white px-10 py-4 rounded-xl text-xl font-bold shadow-md hover:bg-cyber-blue transition">
            SOLICITE SUA CRIAÇÃO DE EMPRESA ONLINE
          </button>
        </Link>
      </div>
    </main>
  );
}
