import React, { useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';

const StoreFloatingButton = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleStoreClick = () => {
    window.open('https://zanvexis-store.vercel.app/', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-32 left-4 sm:bottom-40 sm:left-6 z-50">
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full left-0 mb-2 bg-dark-bg border border-cyber-green/30 rounded-lg p-3 shadow-xl max-w-xs">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-300 font-tech">
              Visite nossa loja
            </p>
            <button
              onClick={() => setShowTooltip(false)}
              className="ml-3 text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
          <div className="absolute bottom-0 left-6 transform translate-y-1/2 rotate-45 w-2 h-2 bg-dark-bg border-r border-b border-cyber-green/30"></div>
        </div>
      )}
      
      <button
        onClick={() => {
          handleStoreClick();
          setShowTooltip(false);
        }}
        className="bg-gradient-to-r from-cyber-green to-emerald-500 p-3 sm:p-4 rounded-full shadow-2xl hover:shadow-cyber-green/25 transition-all duration-300 group"
      >
        <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-white group-hover:scale-110 transition-transform" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-blue rounded-full animate-pulse"></div>
      </button>
    </div>
  );
};

export default StoreFloatingButton;