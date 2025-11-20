'use client';

import { useEffect, useState } from 'react';

// --- CORREÇÃO DO ERRO ---
// Aqui ensinamos ao TypeScript que essas coisas existem na window
declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: any;
  }
}

export default function GoogleTranslator() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Função que o Google chama quando carrega
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'pt', // Idioma original do seu site
          includedLanguages: 'en,pt', // Idiomas permitidos
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    // Verifica se o script já existe para não duplicar
    if (!document.getElementById('google-translate-script')) {
      const addScript = document.createElement('script');
      addScript.id = 'google-translate-script';
      addScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      document.body.appendChild(addScript);
    }

    // Pequeno delay para a animação
    setTimeout(() => setShow(true), 1000);
  }, []);

  return (
    <div 
      id="google_translate_element" 
      // CSS atualizado para ficar no TOPO (top-20) e com z-index alto
      className={`fixed top-20 right-4 z-50 transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}