import React from "react";

export default function Licencas() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-cyber-purple mb-6">Licenças & Direitos de Uso</h1>
      <p className="text-lg text-gray-300 mb-8">
        Esta página detalha as licenças, direitos e obrigações relacionados ao uso dos produtos, automações, aplicativos e sistemas oferecidos pela Zanvexis.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">1. Licença de Uso de Software</h2>
        <p className="text-gray-300">
          Ao acessar qualquer automação, app ou SaaS da Zanvexis, você recebe uma licença de uso limitada, não exclusiva e intransferível, válida para fins comerciais ou pessoais, conforme contratado.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">2. Propriedade Intelectual</h2>
        <p className="text-gray-300">
          Todos os softwares, algoritmos, designs, interfaces, textos e conteúdos são protegidos por direitos autorais e propriedade intelectual da Zanvexis. É proibida qualquer reprodução, modificação ou redistribuição sem autorização formal.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">3. Licenciamento de Terceiros</h2>
        <p className="text-gray-300">
          Algumas automações podem utilizar bibliotecas, serviços ou APIs licenciadas de terceiros. Nesses casos, respeitamos e informamos as condições e restrições de cada componente, conforme os respectivos termos públicos.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">4. Direitos do Usuário</h2>
        <ul className="list-disc pl-6 text-gray-400">
          <li>Utilizar as ferramentas conforme o plano contratado</li>
          <li>Sugerir melhorias e automações personalizadas</li>
          <li>Solicitar esclarecimentos sobre licenciamento</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">5. Restrição de Uso</h2>
        <p className="text-gray-300">
          É vedada a utilização das soluções da Zanvexis para fins ilícitos, concorrência desleal, engenharia reversa, exploração comercial não autorizada ou violação de leis de propriedade intelectual.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-cyber-blue mb-3">6. Dúvidas & Suporte</h2>
        <p className="text-gray-300">
          Dúvidas legais ou técnicas sobre licenciamento? Fale conosco pelo email: <a href="mailto:licencas@zanvexis.com" className="underline text-cyber-purple">licencas@zanvexis.com</a>
        </p>
      </section>
    </main>
  );
}
