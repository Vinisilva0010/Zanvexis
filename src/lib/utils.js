/**
 * Utilitários para manipulação de classes CSS e outras funções auxiliares
 */

/**
 * Combina classes CSS condicionalmente (similar ao clsx/classnames)
 * @param {...any} classes - Classes CSS e condições
 * @returns {string} - String com classes combinadas
 */
export function cn(...classes) {
  return classes
    .filter(Boolean)
    .map(cls => {
      if (typeof cls === 'string') return cls;
      if (typeof cls === 'object' && cls !== null) {
        return Object.entries(cls)
          .filter(([_, condition]) => condition)
          .map(([className, _]) => className)
          .join(' ');
      }
      return '';
    })
    .join(' ')
    .trim();
}

/**
 * Trunca texto com ellipsis
 * @param {string} text - Texto para truncar
 * @param {number} maxLength - Comprimento máximo
 * @returns {string} - Texto truncado
 */
export function truncateText(text, maxLength = 100) {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Formata números para exibição
 * @param {number} num - Número para formatar
 * @returns {string} - Número formatado
 */
export function formatNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

/**
 * Debounce para otimização de performance
 * @param {Function} func - Função para debounce
 * @param {number} wait - Tempo de espera em ms
 * @returns {Function} - Função com debounce
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Gera ID único simples
 * @returns {string} - ID único
 */
export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Verifica se é um ambiente de desenvolvimento
 * @returns {boolean} - true se é desenvolvimento
 */
export function isDev() {
  return process.env.NODE_ENV === 'development';
}

/**
 * Log condicional (apenas em desenvolvimento)
 * @param {...any} args - Argumentos para log
 */
export function devLog(...args) {
  if (isDev()) {
    console.log(...args);
  }
}

