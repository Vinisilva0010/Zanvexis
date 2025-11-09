import React from "react";

export default function Privacidade() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-cyber-purple mb-6">Política de Privacidade</h1>
      <p className="text-lg text-gray-300 mb-8">
        A Zanvexis tem o compromisso com a transparência, privacidade e segurança dos dados de seus usuários durante todo o processo de interação com nossos serviços, produtos e soluções digitais.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">1. Coleta de Dados</h2>
        <p className="text-gray-300">
          Coletamos apenas os dados essenciais para oferecer os nossos serviços, como nome, e-mail, informações para contato e preferências de uso das automações e apps. 
          Alguns dados podem ser coletados automaticamente através de cookies e tecnologias similares, sempre para melhorar sua experiência.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">2. Uso das Informações</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li>Personalizar sua experiência na plataforma</li>
          <li>Melhorar nossos produtos e serviços</li>
          <li>Entrar em contato para suporte e feedbacks</li>
          <li>Enviar comunicações relevantes (você pode optar por não recebê-las)</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">3. Compartilhamento de Dados</h2>
        <p className="text-gray-300">
          Não vendemos ou compartilhamos suas informações pessoais com terceiros, exceto quando necessário para cumprir obrigações legais ou melhorar a experiência dos usuários (como integrações que você autorizar).
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">4. Segurança</h2>
        <p className="text-gray-300">
          Utilizamos criptografia de nível empresarial, conexões HTTPS e políticas rigorosas de segurança para proteger seus dados contra acessos não autorizados, perda ou divulgação indevida.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">5. Seus Direitos</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li>Acessar e corrigir seus dados pessoais</li>
          <li>Solicitar exclusão de sua conta e dados</li>
          <li>Gerenciar suas preferências de comunicação</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">6. Cookies</h2>
        <p className="text-gray-300">
          Utilizamos cookies para análise, segurança e personalização da experiência. Você pode gerenciar suas preferências de cookies no navegador ou na página <a href="/cookies" className="underline text-cyber-blue">Cookies</a>.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">7. Alterações</h2>
        <p className="text-gray-300">
          Esta política pode ser atualizada periodicamente. Notificaremos em caso de alterações importantes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">8. Fale Conosco</h2>
        <p className="text-gray-300">
          Dúvidas? Entre em contato pelo email: <a href="mailto:privacidade@zanvexis.com" className="underline text-cyber-purple">privacidade@zanvexis.com</a>
        </p>
      </section>
    </main>
  );
}
