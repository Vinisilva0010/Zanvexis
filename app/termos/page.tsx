import React from "react";

export default function TermosDeUso() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-cyber-purple mb-6">Termos de Uso</h1>
      <p className="text-lg text-gray-300 mb-8">
        Ao acessar e utilizar a plataforma Zanvexis, você concorda automaticamente com as condições e diretrizes descritas abaixo. Leia atentamente antes de usar nossos serviços.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">1. Aceitação dos Termos</h2>
        <p className="text-gray-300">
          Ao criar uma conta, acessar ou utilizar qualquer funcionalidade do site Zanvexis e seus aplicativos, você declara ter lido, compreendido e aceito integralmente estes Termos de Uso e a Política de Privacidade.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">2. Serviços Oferecidos</h2>
        <p className="text-gray-300">
          Oferecemos automações, aplicativos SaaS e ferramentas digitais para empresas, profissionais e pessoas físicas, tanto em versões gratuitas quanto premium. O acesso premium é realizado mediante assinatura, com teste gratuito de 7 dias.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">3. Cadastro e Responsabilidades do Usuário</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li>Fornecer apenas informações verdadeiras e atualizadas no cadastro</li>
          <li>Zelar pela confidencialidade de suas credenciais de acesso</li>
          <li>Não utilizar os serviços da Zanvexis para fins ilícitos</li>
          <li>Respeitar as normas, integrações e políticas da plataforma</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">4. Propriedade Intelectual</h2>
        <p className="text-gray-300">
          Todo o conteúdo da Zanvexis — incluindo código, design, componentes, textos, vídeos, tutoriais e automações — é protegido por direitos autorais e não pode ser copiado, reproduzido ou distribuído sem autorização prévia.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">5. Limitação de Responsabilidade</h2>
        <p className="text-gray-300">
          Nos empenhamos em garantir alta disponibilidade e segurança dos serviços, mas não somos responsáveis por falhas de terceiros, indisponibilidades momentâneas ou perdas decorrentes de uso inadequado da plataforma.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">6. Cancelamento e Exclusão de Conta</h2>
        <p className="text-gray-300">
          O usuário pode cancelar sua assinatura ou solicitar exclusão de conta a qualquer momento pelos canais oficiais. A exclusão é irreversível e implica remoção de todos os dados pessoais associados.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">7. Atualizações dos Termos</h2>
        <p className="text-gray-300">
          A Zanvexis pode atualizar estes Termos a qualquer momento para refletir mudanças legais ou melhorias no serviço. O uso contínuo da plataforma após alterações implica concordância automática.
        </p>
      </section>
      
      <section>
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">8. Contato</h2>
        <p className="text-gray-300">
          Dúvidas ou solicitações? Entre em contato pelo email: <a href="mailto:contato@zanvexis.com" className="underline text-cyber-purple">contato@zanvexis.com</a>
        </p>
      </section>
    </main>
  );
}
