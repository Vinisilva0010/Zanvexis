import React from "react";

const docsNav = [
  { label: "Introdução", anchor: "intro" },
  { label: "Como Usar a Plataforma", anchor: "howtouse" },
  { label: "Automações & Apps", anchor: "apps" },
  { label: "Projetos Personalizados", anchor: "custom" },
  { label: "Integrações & API", anchor: "api" },
  { label: "Segurança", anchor: "security" },
  { label: "Suporte & FAQ", anchor: "faq" },
  { label: "Comunidade e Roadmap", anchor: "community" },
];

export default function Documentacao() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-5">
      <nav className="flex flex-wrap gap-3 mb-10">
        {docsNav.map(item => (
          <a key={item.anchor} href={`#${item.anchor}`} className="text-cyber-blue hover:text-cyber-purple font-semibold underline transition">{item.label}</a>
        ))}
      </nav>

      <section id="intro" className="mb-12">
        <h1 className="text-4xl lg:text-5xl font-cyber font-bold mb-4 text-cyber-purple">Documentação Zanvexis</h1>
        <p className="text-lg text-gray-300 mb-3">Bem-vindo à central de documentação da Zanvexis. Aqui você encontra tudo sobre nossos apps, automações, integrações e suporte premium!</p>
      </section>

      <section id="howtouse" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Como Usar a Plataforma</h2>
        <ul className="list-decimal pl-6 text-gray-400">
          <li>Explore automações: grátis e premium.</li>
          <li>Assista os vídeos explicativos em cada ferramenta.</li>
          <li>Monte seu Setup personalizado (favoritas e rotinas).</li>
          <li>Teste tudo antes de virar assinante — trial grátis de 7 dias.</li>
        </ul>
      </section>

      <section id="apps" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Automações & Apps Disponíveis</h2>
        <p className="text-gray-300 mb-2">Confira todas as automações: clique na automação para detalhes, vídeo ou tutorial.</p>
        {/* Para cada "app", renderize um Card com descrição e links */}
      </section>

      <section id="custom" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Projetos Sob Medida</h2>
        <p className="text-gray-300">A Zanvexis desenvolve sistemas SaaS, agentes, chatbots, integrações e apps exclusivos. Seja para lojas, academias, clínicas, indústria — peça seu orçamento. <a href="/contato" className="underline text-cyber-purple">Solicite aqui</a>.</p>
      </section>

      <section id="api" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Integrações & API</h2>
        <p className="text-gray-300">Assine o plano Premium e acesse integrações, webhooks e API Key exclusivos.</p>
        {/* Exemplos aqui */}
      </section>

      <section id="security" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Segurança & Privacidade</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li>Criptografia de nível militar e backups automáticos</li>
          <li>Dados protegidos. Transparência total ao usuário</li>
        </ul>
      </section>

      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Suporte & FAQ</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li>Chatbot 24h no site</li>
          <li>Suporte por email: <strong>suporte@zanvexis.com</strong></li>
          <li>Dúvidas técnicas ou comerciais? Visite <a href="/contato" className="underline text-cyber-purple">aqui</a></li>
        </ul>
      </section>

      <section id="community" className="mb-12">
        <h2 className="text-2xl font-bold text-cyber-blue mb-2">Comunidade & Novidades</h2>
        <p className="text-gray-300">Envie ideias para novas automações e acompanhe o roadmap de lançamentos. As funcionalidades mais pedidas entram em desenvolvimento prioritário!</p>
      </section>
    </main>
  );
}
