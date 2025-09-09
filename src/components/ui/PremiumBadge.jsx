/**
 * PremiumBadge - Badge visual para identificar conteúdo premium
 * Componente reutilizável com animações e variantes
 */

import { cn } from '../../lib/utils';

const PremiumBadge = ({ 
  size = 'md', 
  variant = 'default', 
  className = '',
  children,
  animated = true,
  ...props 
}) => {
  // Definir tamanhos
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
    xl: 'px-5 py-2.5 text-lg'
  };

  // Definir variantes
  const variantClasses = {
    default: 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white border-cyber-blue/50',
    gold: 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black border-yellow-400/50',
    green: 'bg-gradient-to-r from-cyber-green to-emerald-500 text-white border-cyber-green/50',
    fire: 'bg-gradient-to-r from-red-500 to-orange-500 text-white border-red-500/50',
    outline: 'bg-transparent border-2 border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-dark-bg'
  };

  // Classes base
  const baseClasses = cn(
    'inline-flex items-center gap-1.5 font-tech font-semibold',
    'border rounded-full backdrop-blur-sm',
    'transition-all duration-300 transform hover:scale-105',
    'shadow-lg hover:shadow-xl',
    sizeClasses[size],
    variantClasses[variant],
    animated && 'animate-pulse hover:animate-none',
    className
  );

  // Conteúdo padrão se não fornecido
  const content = children || (
    <>
      <span className="text-yellow-300">🔥</span>
      <span className="tracking-wider uppercase">Premium</span>
    </>
  );

  return (
    <span 
      className={baseClasses}
      aria-label="Conteúdo Premium"
      role="badge"
      {...props}
    >
      {content}
      
      {/* Efeito de brilho animado */}
      {animated && (
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 animate-pulse" />
      )}
    </span>
  );
};

// Componentes pré-configurados para casos específicos
export const PremiumBadgeHot = (props) => (
  <PremiumBadge variant="fire" {...props}>
    <span className="text-yellow-300">🔥</span>
    <span className="tracking-wider uppercase">Hot</span>
  </PremiumBadge>
);

export const PremiumBadgeNew = (props) => (
  <PremiumBadge variant="green" {...props}>
    <span className="text-white">✨</span>
    <span className="tracking-wider uppercase">Novo</span>
  </PremiumBadge>
);

export const PremiumBadgeVIP = (props) => (
  <PremiumBadge variant="gold" {...props}>
    <span className="text-black">👑</span>
    <span className="tracking-wider uppercase">VIP</span>
  </PremiumBadge>
);

export const PremiumBadgeExclusive = (props) => (
  <PremiumBadge variant="default" {...props}>
    <span className="text-cyber-yellow">⭐</span>
    <span className="tracking-wider uppercase">Exclusivo</span>
  </PremiumBadge>
);

// CSS adicional para animações customizadas (pode ser movido para globals.css)
const customStyles = `
  @keyframes glow-pulse {
    0%, 100% { 
      box-shadow: 0 0 5px rgba(0, 245, 255, 0.5), 0 0 10px rgba(0, 245, 255, 0.3), 0 0 15px rgba(0, 245, 255, 0.1);
    }
    50% { 
      box-shadow: 0 0 10px rgba(0, 245, 255, 0.8), 0 0 20px rgba(0, 245, 255, 0.5), 0 0 30px rgba(0, 245, 255, 0.3);
    }
  }
  
  .premium-badge-glow {
    animation: glow-pulse 2s ease-in-out infinite;
  }
`;

// Injetar estilos customizados
if (typeof window !== 'undefined' && !document.getElementById('premium-badge-styles')) {
  const styleSheet = document.createElement('style');
  styleSheet.id = 'premium-badge-styles';
  styleSheet.textContent = customStyles;
  document.head.appendChild(styleSheet);
}

export default PremiumBadge;

