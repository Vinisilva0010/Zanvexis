'use client'; // Importante porque tem interação de clique

import { useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react'; // Usando seus ícones

interface BotaoProps {
  url: string;
  isPremiumExternal?: boolean;
  appName: string;
}

export default function BotaoAbrirApp({ url, isPremiumExternal, appName }: BotaoProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    // Se NÃO for externo (ex: app interno), deixa o link funcionar normal
    if (!isPremiumExternal) return;

    // Se FOR externo, previne o link padrão e faz a mágica
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Chama a API que criamos para pegar o passaporte
      const response = await fetch('/api/security/get-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appId: appName }) // Manda o nome para log
      });

      const data = await response.json();

      if (data.token) {
        // 2. Abre a URL externa COM o token seguro
        // Remove a barra final se tiver, para não ficar //.
        const cleanUrl = url.replace(/\/$/, "");
        window.open(`${cleanUrl}/?token=${data.token}`, '_blank');
      } else {
        alert('Erro ao validar sua assinatura Premium.');
      }
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro de conexão ao verificar segurança.');
    } finally {
      setLoading(false);
    }
  };

  // Se for interno, retorna null ou um botão simples (depende do seu layout)
  // Aqui vou retornar um botão bonito que serve para os dois casos
  return (
    <a 
      href={url}
      onClick={handleClick}
      target={isPremiumExternal ? undefined : "_blank"} // Externo abre via JS, Interno via HTML
      className={`
        flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg font-bold transition-all
        ${loading ? 'bg-gray-600 cursor-wait' : 'bg-purple-600 hover:bg-purple-700 text-white'}
      `}
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          Validando Acesso...
        </>
      ) : (
        <>
          <ExternalLink className="w-5 h-5" />
          Acessar Ferramenta
        </>
      )}
    </a>
  );
}