/**
 * Middleware de Autenticação Premium para Automações Vercel
 * Sistema de proteção usando API Keys da Zanvexis
 */

// Cache de validações para otimizar performance
const validationCache = new Map();
const rateLimitCache = new Map();

// Configurações
const CONFIG = {
  ZANVEXIS_API_URL: process.env.ZANVEXIS_API_URL || 'https://zanvexis.com',
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutos
  RATE_LIMIT_WINDOW: 60 * 1000, // 1 minuto
  RATE_LIMIT_MAX_REQUESTS: 100, // máximo de requests por IP por minuto
  DEFAULT_AUTOMATION_NAME: 'Automação Premium',
  TIMEOUT_MS: 10000 // 10 segundos timeout
};

/**
 * Extrai API Key da requisição
 * @param {Object} req - Request object
 * @returns {string|null} - API Key ou null
 */
function extractApiKey(req) {
  // 1. Buscar no header x-api-key
  let apiKey = req.headers['x-api-key'];
  
  // 2. Buscar no header authorization (Bearer token)
  if (!apiKey && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith('Bearer ')) {
      apiKey = authHeader.substring(7);
    }
  }
  
  // 3. Buscar no query parameter 'token'
  if (!apiKey && req.query && req.query.token) {
    apiKey = req.query.token;
  }
  
  // 4. Buscar no body (para POST requests)
  if (!apiKey && req.body && req.body.token) {
    apiKey = req.body.token;
  }
  
  // Log da extração (apenas prefixo para segurança)
  console.log('🔍 API Key extraction:', {
    found: !!apiKey,
    source: apiKey ? (
      req.headers['x-api-key'] ? 'header' :
      req.headers.authorization ? 'authorization' :
      req.query?.token ? 'query' : 'body'
    ) : 'none',
    prefix: apiKey ? apiKey.substring(0, 12) + '...' : null
  });
  
  return apiKey;
}

/**
 * Obter IP do cliente
 * @param {Object} req - Request object
 * @returns {string} - IP address
 */
function getClientIP(req) {
  return req.headers['x-forwarded-for']?.split(',')[0] ||
         req.headers['x-real-ip'] ||
         req.connection?.remoteAddress ||
         req.socket?.remoteAddress ||
         'unknown';
}

/**
 * Rate limiting básico
 * @param {string} ip - IP address
 * @returns {boolean} - true se dentro do limite
 */
function checkRateLimit(ip) {
  const now = Date.now();
  const windowStart = now - CONFIG.RATE_LIMIT_WINDOW;
  
  // Limpar entradas antigas
  for (const [key, timestamp] of rateLimitCache.entries()) {
    if (timestamp < windowStart) {
      rateLimitCache.delete(key);
    }
  }
  
  // Contar requests do IP
  const requests = Array.from(rateLimitCache.entries())
    .filter(([key, timestamp]) => key.startsWith(ip + '_') && timestamp > windowStart)
    .length;
  
  if (requests >= CONFIG.RATE_LIMIT_MAX_REQUESTS) {
    console.log('⚠️ Rate limit excedido para IP:', ip);
    return false;
  }
  
  // Adicionar novo request
  rateLimitCache.set(`${ip}_${now}`, now);
  return true;
}

/**
 * Validar API Key no sistema Zanvexis
 * @param {string} apiKey - API Key para validar
 * @param {string} automationId - ID da automação
 * @returns {Object} - Resultado da validação
 */
async function validateApiKeyRemote(apiKey, automationId = null) {
  try {
    console.log('🌐 Validando API Key remotamente...');
    
    const url = `${CONFIG.ZANVEXIS_API_URL}/api/validate-key/${apiKey}`;
    const requestBody = automationId ? {
      automationId,
      action: 'automation_access',
      metadata: {
        timestamp: new Date().toISOString(),
        source: 'vercel_middleware'
      }
    } : null;
    
    const response = await fetch(url, {
      method: requestBody ? 'POST' : 'GET',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Zanvexis-Vercel-Middleware/1.0'
      },
      body: requestBody ? JSON.stringify(requestBody) : undefined,
      timeout: CONFIG.TIMEOUT_MS
    });
    
    const data = await response.json();
    
    console.log('📊 Resposta da validação:', {
      status: response.status,
      valid: data.valid,
      isPremium: data.isPremium,
      remainingRequests: data.remainingRequests
    });
    
    return {
      success: response.ok,
      data: data,
      status: response.status
    };
    
  } catch (error) {
    console.error('❌ Erro na validação remota:', error);
    return {
      success: false,
      data: null,
      error: error.message,
      status: 500
    };
  }
}

/**
 * Validar API Key com cache
 * @param {string} apiKey - API Key para validar
 * @param {string} automationId - ID da automação
 * @returns {Object} - Resultado da validação
 */
async function validateApiKey(apiKey, automationId = null) {
  // Verificar cache primeiro
  const cacheKey = `${apiKey}_${automationId || 'default'}`;
  const cached = validationCache.get(cacheKey);
  
  if (cached && (Date.now() - cached.timestamp) < CONFIG.CACHE_DURATION) {
    console.log('⚡ Usando validação em cache');
    return cached.result;
  }
  
  // Validar remotamente
  const result = await validateApiKeyRemote(apiKey, automationId);
  
  // Cachear resultado (apenas se sucesso)
  if (result.success) {
    validationCache.set(cacheKey, {
      timestamp: Date.now(),
      result: result
    });
    
    // Limpar cache antigo
    if (validationCache.size > 1000) {
      const oldestKey = validationCache.keys().next().value;
      validationCache.delete(oldestKey);
    }
  }
  
  return result;
}

/**
 * Gerar página de erro HTML
 * @param {Object} errorData - Dados do erro
 * @returns {string} - HTML da página de erro
 */
function generateErrorPage(errorData) {
  const {
    automationName = CONFIG.DEFAULT_AUTOMATION_NAME,
    message = 'Esta automação requer plano Premium da Zanvexis',
    upgradeUrl = `${CONFIG.ZANVEXIS_API_URL}/planos`,
    details = null
  } = errorData;
  
  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Acesso Premium Necessário - Zanvexis</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%);
            color: #ffffff;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .container {
            max-width: 500px;
            background: rgba(15, 15, 15, 0.9);
            border: 1px solid #3b82f6;
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 20px 40px rgba(59, 130, 246, 0.1);
            backdrop-filter: blur(10px);
        }
        
        .icon {
            width: 80px;
            height: 80px;
            margin: 0 auto 24px;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 36px;
        }
        
        h1 {
            font-size: 28px;
            margin-bottom: 16px;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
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
        
        .features {
            background: rgba(59, 130, 246, 0.1);
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 32px;
            text-align: left;
        }
        
        .features h3 {
            color: #60a5fa;
            margin-bottom: 12px;
            font-size: 16px;
        }
        
        .features ul {
            list-style: none;
            padding: 0;
        }
        
        .features li {
            padding: 4px 0;
            color: #d1d5db;
            font-size: 14px;
        }
        
        .features li:before {
            content: "✓";
            color: #10b981;
            font-weight: bold;
            margin-right: 8px;
        }
        
        .cta-button {
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            color: white;
            border: none;
            padding: 16px 32px;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            display: inline-block;
            transition: transform 0.2s, box-shadow 0.2s;
            margin-bottom: 16px;
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
        }
        
        .footer {
            font-size: 12px;
            color: #6b7280;
            margin-top: 20px;
        }
        
        .details {
            background: rgba(239, 68, 68, 0.1);
            border: 1px solid rgba(239, 68, 68, 0.3);
            border-radius: 6px;
            padding: 12px;
            margin-top: 20px;
            font-size: 12px;
            color: #fca5a5;
            text-align: left;
        }
        
        @media (max-width: 600px) {
            .container {
                padding: 24px;
            }
            
            h1 {
                font-size: 24px;
            }
            
            .automation-name {
                font-size: 16px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="icon">🔐</div>
        
        <h1>Acesso Premium Necessário</h1>
        
        <div class="automation-name">${automationName}</div>
        
        <div class="message">${message}</div>
        
        <div class="features">
            <h3>🚀 Com o Premium você tem:</h3>
            <ul>
                <li>Acesso a todas as automações avançadas</li>
                <li>API Keys personalizadas</li>
                <li>10.000 execuções por mês</li>
                <li>Suporte prioritário 24/7</li>
                <li>Integrações ilimitadas</li>
            </ul>
        </div>
        
        <a href="${upgradeUrl}" class="cta-button">
            ✨ Fazer Upgrade Premium
        </a>
        
        <div class="footer">
            Powered by <strong>Zanvexis</strong> - Automações Inteligentes
        </div>
        
        ${details ? `<div class="details"><strong>Detalhes técnicos:</strong><br>${details}</div>` : ''}
    </div>
</body>
</html>`;
}

/**
 * Middleware principal de validação Premium
 * @param {Object} options - Opções de configuração
 * @returns {Function} - Função middleware
 */
function validatePremiumAccess(options = {}) {
  const {
    automationId = null,
    automationName = CONFIG.DEFAULT_AUTOMATION_NAME,
    requiredPlan = 'premium',
    enableRateLimit = true,
    customErrorMessage = null,
    skipValidation = false // Para testes/desenvolvimento
  } = options;
  
  return async (req, res, next) => {
    const startTime = Date.now();
    
    try {
      console.log('🔐 Middleware de validação Premium iniciado:', {
        automationId,
        automationName,
        path: req.url,
        method: req.method
      });
      
      // Skip para desenvolvimento se configurado
      if (skipValidation && process.env.NODE_ENV === 'development') {
        console.log('⚠️ Validação pulada (modo desenvolvimento)');
        return next();
      }
      
      const clientIP = getClientIP(req);
      
      // Rate limiting
      if (enableRateLimit && !checkRateLimit(clientIP)) {
        console.log('🚫 Rate limit excedido');
        return res.status(429).json({
          error: 'Rate Limit Exceeded',
          message: 'Muitas tentativas. Tente novamente em alguns minutos.',
          retryAfter: 60
        });
      }
      
      // Extrair API Key
      const apiKey = extractApiKey(req);
      
      if (!apiKey) {
        console.log('❌ API Key não fornecida');
        
        const errorData = {
          automationName,
          message: customErrorMessage || 'API Key necessária para acessar esta automação premium.',
          upgradeUrl: `${CONFIG.ZANVEXIS_API_URL}/planos${automationId ? `?upgrade=${automationId}&reason=no_api_key&source=vercel` : ''}`,
          details: 'Nenhuma API Key encontrada nos headers, query parameters ou body da requisição.'
        };
        
        // Retornar JSON ou HTML baseado no Accept header
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
          return res.status(402).json({
            error: 'API Key Required',
            message: errorData.message,
            upgradeUrl: errorData.upgradeUrl,
            automationName
          });
        } else {
          return res.status(402).send(generateErrorPage(errorData));
        }
      }
      
      // Validar API Key
      console.log('🔍 Validando API Key...');
      const validation = await validateApiKey(apiKey, automationId);
      
      if (!validation.success) {
        console.log('❌ Falha na validação da API Key:', validation.error);
        
        const errorData = {
          automationName,
          message: customErrorMessage || 'Erro na validação da API Key. Verifique sua conexão ou tente gerar uma nova chave.',
          upgradeUrl: `${CONFIG.ZANVEXIS_API_URL}/premium-dashboard`,
          details: validation.error
        };
        
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
          return res.status(503).json({
            error: 'Validation Error',
            message: errorData.message,
            upgradeUrl: errorData.upgradeUrl,
            automationName
          });
        } else {
          return res.status(503).send(generateErrorPage(errorData));
        }
      }
      
      const { data } = validation;
      
      if (!data.valid || !data.isPremium) {
        console.log('🚫 Acesso negado:', { valid: data.valid, isPremium: data.isPremium });
        
        const errorData = {
          automationName,
          message: customErrorMessage || (!data.valid 
            ? 'API Key inválida ou expirada. Gere uma nova chave no dashboard.'
            : 'Esta automação requer plano Premium ativo.'),
          upgradeUrl: `${CONFIG.ZANVEXIS_API_URL}/planos${automationId ? `?upgrade=${automationId}&reason=premium_required&source=vercel` : ''}`,
          details: !data.valid ? 'API Key inválida' : 'Plano Premium necessário'
        };
        
        if (req.headers.accept && req.headers.accept.includes('application/json')) {
          return res.status(402).json({
            error: 'Premium Access Required',
            message: errorData.message,
            upgradeUrl: errorData.upgradeUrl,
            automationName,
            currentPlan: data.isPremium ? 'premium' : 'free'
          });
        } else {
          return res.status(402).send(generateErrorPage(errorData));
        }
      }
      
      // Sucesso - adicionar dados do usuário ao request
      req.user = {
        userId: data.userId,
        isPremium: data.isPremium,
        remainingRequests: data.remainingRequests,
        apiKey: apiKey.substring(0, 12) + '...', // Apenas prefixo para logs
        validatedAt: new Date().toISOString()
      };
      
      // Headers de resposta úteis
      res.setHeader('X-User-Plan', data.isPremium ? 'premium' : 'free');
      res.setHeader('X-Remaining-Requests', data.remainingRequests || 0);
      
      const responseTime = Date.now() - startTime;
      console.log('✅ Validação bem-sucedida:', {
        userId: data.userId,
        remainingRequests: data.remainingRequests,
        responseTime: `${responseTime}ms`
      });
      
      // Continuar para próximo middleware/handler
      next();
      
    } catch (error) {
      console.error('💥 Erro no middleware de validação:', error);
      
      const errorData = {
        automationName,
        message: 'Erro interno na validação. Tente novamente em alguns minutos.',
        upgradeUrl: `${CONFIG.ZANVEXIS_API_URL}/premium-dashboard`,
        details: error.message
      };
      
      if (req.headers.accept && req.headers.accept.includes('application/json')) {
        return res.status(500).json({
          error: 'Internal Validation Error',
          message: errorData.message,
          automationName
        });
      } else {
        return res.status(500).send(generateErrorPage(errorData));
      }
    }
  };
}

// Função utilitária para verificar se usuário é premium (sem middleware completo)
async function isPremiumUser(apiKey) {
  if (!apiKey) return false;
  
  try {
    const validation = await validateApiKey(apiKey);
    return validation.success && validation.data?.valid && validation.data?.isPremium;
  } catch (error) {
    console.error('Erro na verificação premium:', error);
    return false;
  }
}

module.exports = {
  validatePremiumAccess,
  isPremiumUser,
  extractApiKey,
  validateApiKey,
  generateErrorPage,
  CONFIG
};


