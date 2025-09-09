/**
 * UpgradeModal - Modal de conversão para planos Premium
 * Componente responsivo e otimizado para conversão
 */

import { useState, useEffect } from 'react';
import { X, Check, Zap, Crown, Star, ArrowRight, Shield, Headphones } from 'lucide-react';
import { useUserPlan } from '../../hooks/useUserPlan';
import { generateUpgradeUrl, getUpgradeMessage } from '../../utils/planVerification';
import PremiumBadge from './PremiumBadge';

const UpgradeModal = ({ 
  isOpen, 
  onClose, 
  automationName, 
  automationId,
  customMessage = null,
  showCloseButton = true 
}) => {
  const { user, redirectToUpgrade } = useUserPlan();
  const [isClosing, setIsClosing] = useState(false);

  // Fechar modal com ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden'; // Prevenir scroll
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handler para fechar com animação
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200);
  };

  // Handler para upgrade
  const handleUpgrade = () => {
    const upgradeUrl = generateUpgradeUrl(automationId, 'modal_conversion');
    window.location.href = upgradeUrl;
  };

  // Se modal não está aberto, não renderizar
  if (!isOpen && !isClosing) return null;

  // Mensagem personalizada ou padrão
  const upgradeMessage = customMessage || getUpgradeMessage(automationId);

  // Benefícios do plano Premium
  const benefits = [
    { icon: Zap, text: 'Automações ilimitadas', highlight: true },
    { icon: Crown, text: 'Acesso a todas as ferramentas premium', highlight: true },
    { icon: Headphones, text: 'Suporte prioritário 24/7', highlight: false },
    { icon: Star, text: 'Relatórios e analytics avançados', highlight: false },
    { icon: Shield, text: 'Backups automáticos e segurança extra', highlight: false },
    { icon: ArrowRight, text: 'Novas funcionalidades em primeira mão', highlight: false }
  ];

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-200 ${
        isClosing ? 'opacity-0' : 'opacity-100'
      }`}
      onClick={handleClose}
      aria-labelledby="upgrade-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className={`relative w-full max-w-lg bg-dark-surface border border-cyber-blue/30 rounded-2xl shadow-2xl shadow-cyber-blue/20 transition-all duration-200 ${
          isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 pb-4 border-b border-cyber-blue/20">
          {/* Botão de fechar */}
          {showCloseButton && (
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-dark-bg/50 rounded-lg transition-colors"
              aria-label="Fechar modal"
            >
              <X className="h-5 w-5" />
            </button>
          )}

          {/* Título */}
          <div className="pr-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-xl flex items-center justify-center">
                  <Zap className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h2 id="upgrade-modal-title" className="text-xl font-cyber font-bold text-white">
                  🚀 Desbloqueie Esta Automação
                </h2>
                <PremiumBadge size="sm" className="mt-1" />
              </div>
            </div>

            {/* Automação específica */}
            {automationName && (
              <div className="mt-3 p-3 bg-cyber-blue/10 border border-cyber-blue/20 rounded-lg">
                <p className="text-sm text-cyber-blue font-tech">
                  <strong>{automationName}</strong>
                </p>
                <p className="text-xs text-gray-300 mt-1">
                  {upgradeMessage}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Conteúdo */}
        <div className="p-6">
          {/* Benefícios */}
          <div className="mb-6">
            <h3 className="text-lg font-tech font-semibold text-white mb-4 flex items-center gap-2">
              <Crown className="h-5 w-5 text-cyber-yellow" />
              O que você ganha com Premium:
            </h3>
            
            <div className="space-y-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div 
                    key={index} 
                    className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                      benefit.highlight ? 'bg-cyber-green/10 border border-cyber-green/20' : 'hover:bg-dark-bg/30'
                    }`}
                  >
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      benefit.highlight ? 'bg-cyber-green' : 'bg-cyber-blue/20'
                    }`}>
                      <Icon className={`h-4 w-4 ${
                        benefit.highlight ? 'text-white' : 'text-cyber-blue'
                      }`} />
                    </div>
                    <span className="text-sm font-tech text-gray-200">
                      {benefit.text}
                    </span>
                    {benefit.highlight && (
                      <Check className="h-4 w-4 text-cyber-green ml-auto" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preço e CTA */}
          <div className="space-y-4">
            {/* Preço */}
            <div className="text-center p-4 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 border border-cyber-blue/30 rounded-xl">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-3xl font-cyber font-bold text-white">R$ 49</span>
                <span className="text-gray-400 font-tech">/mês</span>
              </div>
              <p className="text-sm text-cyber-green font-tech">
                ✅ Primeiro mês com garantia total
              </p>
            </div>

            {/* Botões */}
            <div className="space-y-3">
              {/* Botão principal */}
              <button
                onClick={handleUpgrade}
                className="w-full cyber-button-glow flex items-center justify-center gap-3 py-4 text-lg font-bold"
                aria-label={`Fazer upgrade para Premium - ${automationName || 'Automação'}`}
              >
                <Crown className="h-5 w-5" />
                <span>Upgrade Premium</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              {/* Link secundário */}
              <div className="text-center">
                <button
                  onClick={handleClose}
                  className="text-sm text-gray-400 hover:text-white font-tech transition-colors"
                >
                  Talvez mais tarde
                </button>
              </div>
            </div>
          </div>

          {/* Garantia */}
          <div className="mt-6 pt-4 border-t border-cyber-blue/20">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400 font-tech">
              <Shield className="h-4 w-4 text-cyber-green" />
              <span>Cancele quando quiser • Suporte 24/7 • Garantia de 30 dias</span>
            </div>
          </div>
        </div>

        {/* Efeito de borda animada */}
        <div className="absolute inset-0 rounded-2xl border border-cyber-blue/50 animate-pulse pointer-events-none" />
      </div>
    </div>
  );
};

export default UpgradeModal;

