'use client';

import { useEffect, useState } from 'react';
import { X } from 'lucide-react'; // Importando o ícone X

// Declaração para o TypeScript não reclamar
declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: any;
  }
}

export default function GoogleTranslator() {
  const [show, setShow] = useState(false); // Controla a animação de entrada
  const [visible, setVisible] = useState(true); // Controla se foi fechado pelo usuário

  useEffect(() => {
    // Inicializa o Google Translate
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'pt',
          includedLanguages: 'en,pt',
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    // Injeta o script se não existir
    if (!document.getElementById('google-translate-script')) {
      const addScript = document.createElement('script');
      addScript.id = 'google-translate-script';
      addScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      document.body.appendChild(addScript);
    }

    // Delay para aparecer suavemente
    setTimeout(() => setShow(true), 1500);
  }, []);

  // Se o usuário fechou, não renderiza nada
  if (!visible) return null;

  return (
    <div 
      // POSICIONAMENTO: Topo Direito (Top-24 para não ficar em cima do menu)
      // Z-INDEX: 50 para ficar acima de tudo
      className={`fixed top-24 right-4 z-50 flex items-center gap-2 transition-all duration-500 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
    >
      {/* O Tradutor do Google */}
      <div id="google_translate_element" />

      {/* O BOTÃO FECHAR (X) */}
      <button
        onClick={() => setVisible(false)}
        className="bg-black/60 backdrop-blur-md border border-white/10 text-white/60 hover:text-white hover:bg-red-500/80 hover:border-red-500 p-2 rounded-full transition-all duration-300 shadow-lg"
        title="Fechar Tradutor"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}