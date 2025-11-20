'use client';

import { useEffect } from 'react';

export default function GoogleTranslateFix() {
  useEffect(() => {
    // --- VACINA FINAL (SEM ERROS DE TYPESCRIPT) ---
    
    // 1. Protege o removeChild
    const originalRemoveChild = Node.prototype.removeChild;
    
    // Adicionei 'this: any' como primeiro argumento. O TypeScript entende isso como tipagem do contexto.
    (Node.prototype.removeChild as any) = function(this: any, child: any) {
      if (child.parentNode !== this) {
        if (console) console.warn('Google Translate bloqueado (removeChild).');
        return child;
      }
      // @ts-ignore
      return originalRemoveChild.apply(this, arguments);
    };

    // 2. Protege o insertBefore
    const originalInsertBefore = Node.prototype.insertBefore;
    
    // Adicionei 'this: any' aqui também
    (Node.prototype.insertBefore as any) = function(this: any, newNode: any, referenceNode: any) {
      if (referenceNode && referenceNode.parentNode !== this) {
        if (console) console.warn('Google Translate bloqueado (insertBefore).');
        return newNode;
      }
      // @ts-ignore
      return originalInsertBefore.apply(this, arguments);
    };
  }, []);

  return null;
}