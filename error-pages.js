/**
 * Páginas de Erro Customizadas para Automações Zanvexis
 * Sistema completo de feedback visual para usuários
 */

// ========== TEMPLATES DE ERRO ==========

/**
 * Página de erro para API Key necessária
 */
function apiKeyRequiredPage(options = {}) {
  const {
    automationName = 'Automação Premium',
    message = 'Esta automação requer uma API Key válida.',
    upgradeUrl = 'https://zanvexis.com/planos',
    supportEmail = 'suporte@zanvexis.com'
  } = options;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API Key Necessária - ${automationName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        ${getBaseStyles()}
        
        .icon-key {
            background: linear-gradient(135deg, #f59e0b, #d97706);
        }
        
        .steps {
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(245, 158, 11, 0.3);
            border-radius: 12px;
            padding: 24px;
            margin: 24px 0;
        }
        
        .step {
            display: flex;
            align-items: flex-start;
            margin-bottom: 16px;
            padding: 12px;
            background: rgba(15, 15, 15, 0.5);
            border-radius: 8px;
        }
        
        .step-number {
            width: 28px;
            height: 28px;
            background: linear-gradient(135deg, #f59e0b, #d97706);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
            font-size: 14px;
            margin-right: 16px;
            flex-shrink: 0;
        }
        
        .step-content h4 {
            color: #fbbf24;
            margin: 0 0 4px 0;
            font-size: 14px;
            font-weight: 600;
        }
        
        .step-content p {
            color: #d1d5db;
            margin: 0;
            font-size: 13px;
            line-height: 1.4;
        }
        
        .api-example {
            background: #1f2937;
            border: 1px solid #374151;
            border-radius: 8px;
            padding: 16px;
            margin: 16px 0;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            color: #e5e7eb;
            overflow-x: auto;
        }
        
        .api-example .highlight {
            color: #fbbf24;
            font-weight: 600;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="icon icon-key">🔑</div>
        
        <h1>API Key Necessária</h1>
        
        <div class="automation-name">${automationName}</div>
        
        <div class="message">${message}</div>
        
        <div class="steps">
            <h3 style="color: #fbbf24; margin-bottom: 20px; font-size: 16px;">
                🚀 Como obter sua API Key:
            </h3>
            
            <div class="step">
                <div class="step-number">1</div>
                <div class="step-content">
                    <h4>Faça upgrade para Premium</h4>
                    <p>API Keys estão disponíveis apenas para usuários Premium</p>
                </div>
            </div>
            
            <div class="step">
                <div class="step-number">2</div>
                <div class="step-content">
                    <h4>Acesse o Dashboard Premium</h4>
                    <p>Vá para a aba "API Key" no seu dashboard</p>
                </div>
            </div>
            
            <div class="step">
                <div class="step-number">3</div>
                <div class="step-content">
                    <h4>Gere sua chave única</h4>
                    <p>Clique em "Gerar API Key" e copie sua chave</p>
                </div>
            </div>
            
            <div class="step">
                <div class="step-number">4</div>
                <div class="step-content">
                    <h4>Use na automação</h4>
                    <p>Adicione ?token=sua_api_key na URL</p>
                </div>
            </div>
        </div>
        
        <div class="api-example">
            <div style="color: #9ca3af; margin-bottom: 8px;">Exemplo de uso:</div>
            <div>
                https://sua-automacao.vercel.app/api/endpoint<span class="highlight">?token=zx_user_123_1640995200000_abc123</span>
            </div>
        </div>
        
        <a href="${upgradeUrl}" class="cta-button">
            ⭐ Fazer Upgrade Premium
        </a>
        
        <div class="footer">
            <p>Precisa de ajuda? <a href="mailto:${supportEmail}" style="color: #60a5fa;">Fale conosco</a></p>
            <p style="margin-top: 8px;">Powered by <strong>Zanvexis</strong></p>
        </div>
    </div>
</body>
</html>`;
}

/**
 * Página de erro para acesso Premium necessário
 */
function premiumRequiredPage(options = {}) {
  const {
    automationName = 'Automação Premium',
    message = 'Esta automação requer plano Premium ativo.',
    upgradeUrl = 'https://zanvexis.com/planos',
    currentPlan = 'free',
    features = [
      'Automações ilimitadas',
      'Suporte prioritário',
      'API Keys personalizadas',
      'Integrações avançadas'
    ]
  } = options;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Premium Necessário - ${automationName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        ${getBaseStyles()}
        
        .icon-crown {
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
        }
        
        .plan-comparison {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 24px 0;
        }
        
        .plan-card {
            background: rgba(15, 15, 15, 0.7);
            border-radius: 12px;
            padding: 20px;
            text-align: center;
            border: 2px solid transparent;
        }
        
        .plan-card.current {
            border-color: #6b7280;
        }
        
        .plan-card.premium {
            border-color: #8b5cf6;
            background: rgba(139, 92, 246, 0.1);
        }
        
        .plan-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 8px;
        }
        
        .plan-card.current .plan-title {
            color: #9ca3af;
        }
        
        .plan-card.premium .plan-title {
            color: #a78bfa;
        }
        
        .plan-price {
            font-size: 24px;
            font-weight: 700;
            margin-bottom: 16px;
        }
        
        .plan-features {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .plan-features li {
            padding: 4px 0;
            font-size: 13px;
            color: #d1d5db;
        }
        
        .plan-features li:before {
            margin-right: 8px;
            font-weight: bold;
        }
        
        .plan-card.current .plan-features li:before {
            content: "❌";
        }
        
        .plan-card.premium .plan-features li:before {
            content: "✅";
            color: #10b981;
        }
        
        @media (max-width: 640px) {
            .plan-comparison {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="icon icon-crown">👑</div>
        
        <h1>Premium Necessário</h1>
        
        <div class="automation-name">${automationName}</div>
        
        <div class="message">${message}</div>
        
        <div class="plan-comparison">
            <div class="plan-card current">
                <div class="plan-title">Seu Plano Atual</div>
                <div class="plan-price" style="color: #9ca3af;">Gratuito</div>
                <ul class="plan-features">
                    <li>Automações básicas</li>
                    <li>Suporte limitado</li>
                    <li>10 execuções/mês</li>
                </ul>
            </div>
            
            <div class="plan-card premium">
                <div class="plan-title">Premium</div>
                <div class="plan-price" style="color: #a78bfa;">R$ 97/mês</div>
                <ul class="plan-features">
                    ${features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
        </div>
        
        <a href="${upgradeUrl}" class="cta-button">
            🚀 Upgrade para Premium
        </a>
        
        <div class="footer">
            <p><strong>7 dias grátis</strong> • Cancele quando quiser</p>
            <p style="margin-top: 8px;">Powered by <strong>Zanvexis</strong></p>
        </div>
    </div>
</body>
</html>`;
}

/**
 * Página de erro para API Key inválida
 */
function invalidApiKeyPage(options = {}) {
  const {
    automationName = 'Automação Premium',
    reason = 'API Key inválida ou expirada',
    dashboardUrl = 'https://zanvexis.com/premium-dashboard'
  } = options;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API Key Inválida - ${automationName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        ${getBaseStyles()}
        
        .icon-error {
            background: linear-gradient(135deg, #ef4444, #dc2626);
        }
        
        .troubleshooting {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 12px;
            padding: 24px;
            margin: 24px 0;
        }
        
        .troubleshooting h3 {
            color: #fca5a5;
            margin-bottom: 16px;
            font-size: 16px;
        }
        
        .troubleshooting ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .troubleshooting li {
            padding: 8px 0;
            color: #d1d5db;
            font-size: 14px;
            border-bottom: 1px solid rgba(239, 68, 68, 0.1);
        }
        
        .troubleshooting li:last-child {
            border-bottom: none;
        }
        
        .troubleshooting li:before {
            content: "🔍";
            margin-right: 8px;
        }
        
        .action-buttons {
            display: flex;
            gap: 12px;
            justify-content: center;
            flex-wrap: wrap;
            margin: 24px 0;
        }
        
        .secondary-button {
            background: rgba(59, 130, 246, 0.1);
            border: 1px solid rgba(59, 130, 246, 0.3);
            color: #60a5fa;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 500;
            transition: all 0.2s;
            font-size: 14px;
        }
        
        .secondary-button:hover {
            background: rgba(59, 130, 246, 0.2);
            transform: translateY(-1px);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="icon icon-error">🚫</div>
        
        <h1>API Key Inválida</h1>
        
        <div class="automation-name">${automationName}</div>
        
        <div class="message">${reason}</div>
        
        <div class="troubleshooting">
            <h3>🔍 Possíveis causas:</h3>
            <ul>
                <li>API Key foi revogada ou regenerada</li>
                <li>Plano Premium expirou ou foi cancelado</li>
                <li>Chave foi copiada incorretamente</li>
                <li>Limite de requests mensais excedido</li>
                <li>API Key não foi fornecida corretamente</li>
            </ul>
        </div>
        
        <div class="action-buttons">
            <a href="${dashboardUrl}" class="cta-button">
                🔑 Verificar API Key
            </a>
            <a href="${dashboardUrl}?tab=api-key" class="secondary-button">
                🔄 Regenerar Chave
            </a>
        </div>
        
        <div class="footer">
            <p>Precisa de ajuda? <a href="mailto:suporte@zanvexis.com" style="color: #60a5fa;">Fale conosco</a></p>
            <p style="margin-top: 8px;">Powered by <strong>Zanvexis</strong></p>
        </div>
    </div>
</body>
</html>`;
}

/**
 * Página de erro para rate limit excedido
 */
function rateLimitPage(options = {}) {
  const {
    automationName = 'Automação Premium',
    retryAfter = 60,
    currentLimit = 100,
    upgradeUrl = 'https://zanvexis.com/planos'
  } = options;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Limite Excedido - ${automationName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        ${getBaseStyles()}
        
        .icon-limit {
            background: linear-gradient(135deg, #f59e0b, #d97706);
        }
        
        .countdown {
            background: rgba(245, 158, 11, 0.1);
            border: 1px solid rgba(245, 158, 11, 0.3);
            border-radius: 12px;
            padding: 24px;
            margin: 24px 0;
            text-align: center;
        }
        
        .countdown-timer {
            font-size: 36px;
            font-weight: 700;
            color: #fbbf24;
            margin: 16px 0;
            font-family: 'Courier New', monospace;
        }
        
        .limits-info {
            background: rgba(15, 15, 15, 0.5);
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }
        
        .limits-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-top: 16px;
        }
        
        .limit-item {
            text-align: center;
            padding: 12px;
            background: rgba(245, 158, 11, 0.1);
            border-radius: 8px;
        }
        
        .limit-value {
            font-size: 24px;
            font-weight: 700;
            color: #fbbf24;
        }
        
        .limit-label {
            font-size: 12px;
            color: #d1d5db;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        @media (max-width: 640px) {
            .limits-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
    <script>
        function startCountdown(seconds) {
            const timer = document.getElementById('countdown-timer');
            
            function updateTimer() {
                const minutes = Math.floor(seconds / 60);
                const secs = seconds % 60;
                timer.textContent = minutes.toString().padStart(2, '0') + ':' + secs.toString().padStart(2, '0');
                
                if (seconds > 0) {
                    seconds--;
                    setTimeout(updateTimer, 1000);
                } else {
                    timer.textContent = '00:00';
                    document.getElementById('retry-message').style.display = 'block';
                }
            }
            
            updateTimer();
        }
        
        window.onload = function() {
            startCountdown(${retryAfter});
        };
    </script>
</head>
<body>
    <div class="container">
        <div class="icon icon-limit">⏱️</div>
        
        <h1>Limite de Requests Excedido</h1>
        
        <div class="automation-name">${automationName}</div>
        
        <div class="message">
            Você atingiu o limite de ${currentLimit} requests por minuto. 
            Aguarde alguns minutos antes de tentar novamente.
        </div>
        
        <div class="countdown">
            <h3 style="color: #fbbf24; margin-bottom: 8px;">⏳ Tente novamente em:</h3>
            <div id="countdown-timer" class="countdown-timer">--:--</div>
            <div id="retry-message" style="display: none; color: #10b981; font-weight: 600;">
                ✅ Você pode tentar novamente agora!
            </div>
        </div>
        
        <div class="limits-info">
            <h3 style="color: #fbbf24; margin-bottom: 16px; text-align: center;">
                📊 Seus Limites Atuais
            </h3>
            <div class="limits-grid">
                <div class="limit-item">
                    <div class="limit-value">${currentLimit}</div>
                    <div class="limit-label">Requests/Minuto</div>
                </div>
                <div class="limit-item">
                    <div class="limit-value">10K</div>
                    <div class="limit-label">Requests/Mês</div>
                </div>
            </div>
        </div>
        
        <a href="${upgradeUrl}" class="cta-button">
            🚀 Upgrade para Limites Maiores
        </a>
        
        <div class="footer">
            <p><strong>Dica:</strong> Implemente cache local para reduzir requests</p>
            <p style="margin-top: 8px;">Powered by <strong>Zanvexis</strong></p>
        </div>
    </div>
</body>
</html>`;
}

/**
 * Página de erro genérica para erros internos
 */
function internalErrorPage(options = {}) {
  const {
    automationName = 'Automação Premium',
    errorCode = '500',
    message = 'Erro interno no servidor',
    supportEmail = 'suporte@zanvexis.com'
  } = options;

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Erro ${errorCode} - ${automationName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        ${getBaseStyles()}
        
        .icon-error {
            background: linear-gradient(135deg, #6b7280, #4b5563);
        }
        
        .error-details {
            background: rgba(107, 114, 128, 0.1);
            border: 1px solid rgba(107, 114, 128, 0.3);
            border-radius: 12px;
            padding: 24px;
            margin: 24px 0;
        }
        
        .error-code {
            font-size: 48px;
            font-weight: 700;
            color: #9ca3af;
            text-align: center;
            margin-bottom: 16px;
            font-family: 'Courier New', monospace;
        }
        
        .next-steps {
            list-style: none;
            padding: 0;
            margin: 16px 0;
        }
        
        .next-steps li {
            padding: 8px 0;
            color: #d1d5db;
            font-size: 14px;
        }
        
        .next-steps li:before {
            content: "💡";
            margin-right: 8px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="icon icon-error">⚠️</div>
        
        <h1>Oops! Algo deu errado</h1>
        
        <div class="automation-name">${automationName}</div>
        
        <div class="error-details">
            <div class="error-code">${errorCode}</div>
            <div style="text-align: center; color: #d1d5db; margin-bottom: 20px;">
                ${message}
            </div>
            
            <h3 style="color: #9ca3af; margin-bottom: 12px;">💡 O que você pode fazer:</h3>
            <ul class="next-steps">
                <li>Aguarde alguns minutos e tente novamente</li>
                <li>Verifique se sua API Key está correta</li>
                <li>Confirme se seu plano Premium está ativo</li>
                <li>Entre em contato conosco se o problema persistir</li>
            </ul>
        </div>
        
        <a href="mailto:${supportEmail}" class="cta-button">
            📧 Relatar Problema
        </a>
        
        <div class="footer">
            <p>Erro ID: <code style="color: #9ca3af;">${Date.now()}</code></p>
            <p style="margin-top: 8px;">Powered by <strong>Zanvexis</strong></p>
        </div>
    </div>
</body>
</html>`;
}

// ========== ESTILOS BASE ==========
function getBaseStyles() {
  return `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%);
            color: #ffffff;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            line-height: 1.6;
        }
        
        .container {
            max-width: 520px;
            background: rgba(15, 15, 15, 0.95);
            border: 1px solid rgba(59, 130, 246, 0.3);
            border-radius: 16px;
            padding: 40px;
            text-align: center;
            box-shadow: 
                0 20px 40px rgba(0, 0, 0, 0.4),
                0 0 40px rgba(59, 130, 246, 0.1);
            backdrop-filter: blur(20px);
        }
        
        .icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 36px;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
        }
        
        h1 {
            font-size: 28px;
            margin-bottom: 16px;
            background: linear-gradient(135deg, #60a5fa, #a78bfa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 700;
        }
        
        .automation-name {
            font-size: 18px;
            color: #60a5fa;
            margin-bottom: 8px;
            font-weight: 600;
        }
        
        .message {
            font-size: 16px;
            color: #d1d5db;
            margin-bottom: 32px;
            line-height: 1.6;
        }
        
        .cta-button {
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            color: white;
            border: none;
            padding: 16px 32px;
            border-radius: 12px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            transition: all 0.3s ease;
            margin: 8px;
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4);
        }
        
        .footer {
            font-size: 12px;
            color: #6b7280;
            margin-top: 32px;
            padding-top: 20px;
            border-top: 1px solid rgba(59, 130, 246, 0.1);
        }
        
        .footer a {
            color: inherit;
            text-decoration: none;
        }
        
        .footer a:hover {
            text-decoration: underline;
        }
        
        @media (max-width: 600px) {
            .container {
                padding: 24px;
                margin: 10px;
            }
            
            h1 {
                font-size: 24px;
            }
            
            .automation-name {
                font-size: 16px;
            }
            
            .message {
                font-size: 14px;
            }
            
            .cta-button {
                width: 100%;
                margin: 8px 0;
            }
        }
    `;
}

// ========== FUNÇÕES AUXILIARES ==========

/**
 * Gera página de erro baseada no tipo e contexto
 */
function generateErrorPage(errorType, options = {}) {
  switch (errorType) {
    case 'api_key_required':
      return apiKeyRequiredPage(options);
      
    case 'premium_required':
      return premiumRequiredPage(options);
      
    case 'invalid_api_key':
      return invalidApiKeyPage(options);
      
    case 'rate_limit':
      return rateLimitPage(options);
      
    case 'internal_error':
      return internalErrorPage(options);
      
    default:
      return internalErrorPage({
        ...options,
        message: 'Erro desconhecido no sistema'
      });
  }
}

/**
 * Gera resposta de erro em JSON
 */
function generateErrorJson(errorType, options = {}) {
  const {
    automationName = 'Automação Premium',
    upgradeUrl = 'https://zanvexis.com/planos',
    currentPlan = 'free'
  } = options;

  const baseError = {
    success: false,
    automationName,
    timestamp: new Date().toISOString()
  };

  switch (errorType) {
    case 'api_key_required':
      return {
        ...baseError,
        error: 'API Key Required',
        message: 'Esta automação requer uma API Key válida',
        upgradeUrl,
        code: 'NO_API_KEY'
      };
      
    case 'premium_required':
      return {
        ...baseError,
        error: 'Premium Access Required',
        message: 'Esta automação é exclusiva para usuários Premium',
        upgradeUrl,
        currentPlan,
        code: 'PREMIUM_REQUIRED'
      };
      
    case 'invalid_api_key':
      return {
        ...baseError,
        error: 'Invalid API Key',
        message: 'API Key inválida ou expirada',
        dashboardUrl: 'https://zanvexis.com/premium-dashboard',
        code: 'INVALID_KEY'
      };
      
    case 'rate_limit':
      return {
        ...baseError,
        error: 'Rate Limit Exceeded',
        message: 'Limite de requests excedido',
        retryAfter: options.retryAfter || 60,
        code: 'RATE_LIMIT'
      };
      
    default:
      return {
        ...baseError,
        error: 'Internal Error',
        message: 'Erro interno no servidor',
        code: 'INTERNAL_ERROR'
      };
  }
}

module.exports = {
  generateErrorPage,
  generateErrorJson,
  apiKeyRequiredPage,
  premiumRequiredPage,
  invalidApiKeyPage,
  rateLimitPage,
  internalErrorPage
};


