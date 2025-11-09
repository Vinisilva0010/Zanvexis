import React from "react";

export default function Cookies() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-cyber-purple mb-6">Política de Cookies</h1>
      <p className="text-lg text-gray-300 mb-8">
        Esta página explica como a Zanvexis utiliza cookies e tecnologias similares para aprimorar sua experiência em nossa plataforma.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">1. O que são Cookies?</h2>
        <p className="text-gray-300">
          Cookies são pequenos arquivos de texto armazenados em seu navegador quando você visita nosso site. Eles servem para ajudar na navegação, lembrar suas preferências e coletar dados estatísticos para melhorar nossos serviços.
        </p>
      </section>
      
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">2. Tipos de Cookies que Usamos</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li><strong>Cookies essenciais:</strong> Garantem o funcionamento básico da plataforma (login, segurança, acesso ao painel).</li>
          <li><strong>Cookies de desempenho:</strong> Coletam dados estatísticos e ajudam a melhorar a experiência (tempo de carregamento, páginas mais acessadas).</li>
          <li><strong>Cookies de preferências:</strong> Memorizam escolhas feitas pelo usuário, como idioma, temas e automações favoritas.</li>
          <li><strong>Cookies de terceiros:</strong> Utilizados por parceiros para integrações autorizadas (analytics, chat, etc.). Não compartilhamos dados sem seu consentimento.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">3. Gerenciamento de Cookies</h2>
        <p className="text-gray-300">
          Você pode gerenciar ou bloquear cookies diretamente nas configurações do seu navegador. Ao continuar navegando em nosso site, você aceita o uso de cookies conforme esta política.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">4. Atualizações da Política</h2>
        <p className="text-gray-300">
          Esta política de cookies pode ser alterada para refletir melhorias ou mudanças legais. Notificaremos os usuários em caso de atualizações importantes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">5. Fale Conosco</h2>
        <p className="text-gray-300">
          Possui dúvidas? Entre em contato pelo e-mail: <a href="mailto:privacidade@zanvexis.com" className="underline text-cyber-purple">privacidade@zanvexis.com</a>
        </p>
      </section>
    </main>
  );
}
