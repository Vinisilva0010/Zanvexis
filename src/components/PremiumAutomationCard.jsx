/**
 * PremiumAutomationCard - Card completo para automações premium
 * Integra verificação de planos, modal de upgrade e execução
 */

import { useState } from 'react';
import { Play, Lock, ArrowRight, Eye, Clock, Users, BarChart3 } from 'lucide-react';
import { useAutomationAccess } from '../hooks/useUserPlan';
import PremiumBadge, { PremiumBadgeHot, PremiumBadgeNew } from './ui/PremiumBadge';
import UpgradeModal from './ui/UpgradeModal';

const PremiumAutomationCard = ({
  title,
  description,
  videoUrl,
  automationId,
  automationUrl,
  category = 'Automação',
  difficulty = 'Intermediário',
  estimatedTime = '5 min',
  users = '1.2k',
  rating = 4.8,
  isNew = false,
  isHot = false,
  features = [],
  className = ''
}) => {
  const {
    hasAccess,
    isPremiumAutomation,
    needsUpgrade,
    executeAutomation,
    upgradeMessage,
    isLoading
  } = useAutomationAccess(automationId);

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Handler para clique no card
  const handleCardClick = () => {
    if (hasAccess) {
      executeAutomation(automationUrl);
    } else if (needsUpgrade) {
      setShowUpgradeModal(true);
    } else {
      // Automação gratuita
      executeAutomation(automationUrl);
    }
  };

  // Preview do vídeo (se disponível)
  const handlePreview = (e) => {
    e.stopPropagation();
    if (videoUrl) {
      window.open(videoUrl, '_blank');
    }
  };

  if (isLoading) {
    return (
      <div className="cyber-card animate-pulse">
        <div className="h-48 bg-dark-bg/50 rounded-lg mb-4"></div>
        <div className="space-y-3">
          <div className="h-6 bg-dark-bg/50 rounded"></div>
          <div className="h-4 bg-dark-bg/50 rounded w-3/4"></div>
          <div className="h-10 bg-dark-bg/50 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div 
        className={`
          cyber-card group cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyber-blue/30
          ${needsUpgrade ? 'border-cyber-yellow/40 hover:border-cyber-yellow/60' : ''}
          ${className}
        `}
        onClick={handleCardClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="button"
        tabIndex={0}
        aria-label={`${title} - ${needsUpgrade ? 'Requer upgrade Premium' : 'Acessar automação'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleCardClick();
          }
        }}
      >
        {/* Header com badges */}
        <div className="relative mb-4">
          {/* Preview/Thumbnail */}
          <div className="relative h-48 bg-gradient-to-br from-dark-bg to-dark-surface rounded-lg overflow-hidden border border-cyber-blue/20">
            {videoUrl ? (
              <div className="absolute inset-0 flex items-center justify-center bg-dark-bg/80">
                <button
                  onClick={handlePreview}
                  className="flex items-center gap-2 px-4 py-2 bg-cyber-blue/20 hover:bg-cyber-blue/40 border border-cyber-blue/50 rounded-lg transition-colors"
                  aria-label="Ver preview do vídeo"
                >
                  <Play className="h-4 w-4 text-cyber-blue" />
                  <span className="text-sm font-tech text-cyber-blue">Preview</span>
                </button>
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-cyber-blue/50 mx-auto mb-2" />
                  <span className="text-sm font-tech text-gray-400">Automação</span>
                </div>
              </div>
            )}

            {/* Overlay com status */}
            {needsUpgrade && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[1px]">
                <Lock className="h-8 w-8 text-cyber-yellow" />
              </div>
            )}
          </div>

          {/* Badges no canto superior */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {isPremiumAutomation && <PremiumBadge size="sm" />}
            {isNew && <PremiumBadgeNew size="sm" />}
            {isHot && <PremiumBadgeHot size="sm" />}
          </div>

          {/* Categoria no canto superior direito */}
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 bg-dark-bg/80 border border-cyber-blue/30 rounded text-xs font-tech text-cyber-blue">
              {category}
            </span>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-4">
          {/* Título e descrição */}
          <div>
            <h3 className="text-xl font-cyber font-bold text-white mb-2 group-hover:text-cyber-blue transition-colors">
              {title}
            </h3>
            <p className="text-gray-400 font-tech text-sm leading-relaxed line-clamp-2">
              {description}
            </p>
          </div>

          {/* Metadados */}
          <div className="flex items-center justify-between text-xs font-tech text-gray-500">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{estimatedTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>{users}</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <span>★</span>
              <span>{rating}</span>
            </div>
          </div>

          {/* Features (se disponível) */}
          {features.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {features.slice(0, 3).map((feature, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-cyber-blue/10 text-cyber-blue text-xs font-tech rounded"
                >
                  {feature}
                </span>
              ))}
              {features.length > 3 && (
                <span className="px-2 py-1 bg-gray-600/20 text-gray-400 text-xs font-tech rounded">
                  +{features.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Botão de ação */}
          <div className="pt-2">
            {hasAccess ? (
              <button className="w-full cyber-button-glow flex items-center justify-center gap-2 py-3">
                <Play className="h-4 w-4" />
                <span>Executar Agora</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : needsUpgrade ? (
              <div className="space-y-2">
                <button 
                  className="w-full bg-gradient-to-r from-cyber-yellow/20 to-orange-500/20 border-2 border-cyber-yellow/50 hover:border-cyber-yellow text-cyber-yellow font-tech font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowUpgradeModal(true);
                  }}
                >
                  <Lock className="h-4 w-4" />
                  <span>Upgrade para Acessar</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                {upgradeMessage && (
                  <p className="text-xs text-gray-500 font-tech text-center px-2">
                    {upgradeMessage}
                  </p>
                )}
              </div>
            ) : (
              <button className="w-full cyber-button flex items-center justify-center gap-2 py-3">
                <Play className="h-4 w-4" />
                <span>Usar Gratuitamente</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Preview button (se não tem acesso) */}
          {needsUpgrade && videoUrl && (
            <button
              onClick={handlePreview}
              className="w-full mt-2 text-sm font-tech text-cyber-blue hover:text-white transition-colors flex items-center justify-center gap-2 py-2 border border-cyber-blue/30 hover:border-cyber-blue/60 rounded-lg"
            >
              <Eye className="h-4 w-4" />
              <span>Ver Demonstração</span>
            </button>
          )}
        </div>

        {/* Efeito de hover */}
        {isHovered && (
          <div className="absolute inset-0 rounded-lg border-2 border-cyber-blue/50 pointer-events-none animate-pulse" />
        )}
      </div>

      {/* Modal de upgrade */}
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        automationName={title}
        automationId={automationId}
        customMessage={upgradeMessage}
      />
    </>
  );
};

export default PremiumAutomationCard;

