/**
 * EXEMPLO: Como proteger uma automação no Vercel com middleware Zanvexis
 * Este arquivo mostra diferentes formas de aplicar a proteção Premium
 */

// Importar o middleware
const { validatePremiumAccess, isPremiumUser, extractApiKey } = require('./middleware/auth');

// ========== EXEMPLO 1: API Route Básica (Next.js App Router) ==========
/**
 * app/api/analytics/route.js
 * Automação Analytics Pro protegida
 */
export async function GET(request) {
  // Aplicar middleware de forma manual
  return new Promise((resolve) => {
    const middleware = validatePremiumAccess({
      automationId: 'analytics-pro',
      automationName: 'Analytics Pro - Análise Avançada',
      customErrorMessage: 'Esta ferramenta de analytics avançado é exclusiva para usuários Premium.'
    });
    
    // Simular req/res do Express para compatibilidade
    const req = {
      url: request.url,
      method: request.method,
      headers: Object.fromEntries(request.headers.entries()),
      query: Object.fromEntries(new URL(request.url).searchParams.entries())
    };
    
    const res = {
      status: (code) => ({ 
        json: (data) => resolve(Response.json(data, { status: code })),
        send: (html) => resolve(new Response(html, { 
          status: code, 
          headers: { 'Content-Type': 'text/html' } 
        }))
      }),
      setHeader: (name, value) => {
        // Headers podem ser adicionados aqui se necessário
      }
    };
    
    middleware(req, res, async () => {
      // Lógica da automação (executada apenas se usuário é premium)
      try {
        const result = await executeAnalytics(req.query);
        resolve(Response.json({
          success: true,
          data: result,
          message: 'Análise concluída com sucesso',
          user: req.user // Dados do usuário validado
        }));
      } catch (error) {
        resolve(Response.json({
          success: false,
          error: error.message
        }, { status: 500 }));
      }
    });
  });
}

async function executeAnalytics(params) {
  // Sua lógica de analytics aqui
  return {
    insights: ['Dados processados', 'Tendências identificadas'],
    charts: ['Gráfico 1', 'Gráfico 2'],
    processedAt: new Date().toISOString()
  };
}

// ========== EXEMPLO 2: Vercel Serverless Function (Pages Router) ==========
/**
 * api/chatbot-ia.js
 * Automação Chatbot IA protegida
 */
const { validatePremiumAccess } = require('../middleware/auth');

// Aplicar middleware como wrapper
const premiumMiddleware = validatePremiumAccess({
  automationId: 'chatbot-ia',
  automationName: 'Chatbot IA - Criador Inteligente',
  customErrorMessage: 'A criação de chatbots com IA é exclusiva do plano Premium.'
});

export default function handler(req, res) {
  // Aplicar middleware primeiro
  premiumMiddleware(req, res, async () => {
    // Lógica protegida da automação
    try {
      if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Método não permitido' });
      }
      
      const { prompt, style, personality } = req.body;
      
      // Validar parâmetros
      if (!prompt) {
        return res.status(400).json({ 
          error: 'Prompt é obrigatório',
          message: 'Forneça um prompt para criar o chatbot'
        });
      }
      
      // Executar criação do chatbot
      const chatbot = await createChatbotWithIA({
        prompt,
        style: style || 'professional',
        personality: personality || 'helpful',
        userId: req.user.userId // Usar dados do usuário validado
      });
      
      // Resposta de sucesso
      res.status(200).json({
        success: true,
        chatbot: chatbot,
        message: 'Chatbot criado com sucesso!',
        usage: {
          remainingRequests: req.user.remainingRequests - 1
        }
      });
      
    } catch (error) {
      console.error('Erro na criação do chatbot:', error);
      res.status(500).json({
        success: false,
        error: 'Erro interno na criação do chatbot',
        message: 'Tente novamente em alguns minutos'
      });
    }
  });
}

async function createChatbotWithIA({ prompt, style, personality, userId }) {
  // Simular criação de chatbot
  return {
    id: `chatbot_${Date.now()}`,
    name: `Chatbot ${prompt.substring(0, 20)}...`,
    style,
    personality,
    responses: [
      'Olá! Como posso ajudar?',
      'Estou aqui para responder suas dúvidas',
      'Que mais posso fazer por você?'
    ],
    createdAt: new Date().toISOString(),
    createdBy: userId
  };
}

// ========== EXEMPLO 3: Express.js App ==========
/**
 * server.js
 * API completa com múltiplas automações protegidas
 */
const express = require('express');
const { validatePremiumAccess, isPremiumUser } = require('./middleware/auth');

const app = express();
app.use(express.json());

// Middleware global de CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, x-api-key, Authorization');
  next();
});

// ========== Rota: Sistema de Estoque ==========
app.use('/api/estoque', validatePremiumAccess({
  automationId: 'sistema-estoque',
  automationName: 'Sistema de Estoque Inteligente',
  customErrorMessage: 'O controle avançado de estoque é exclusivo para usuários Premium.'
}));

app.get('/api/estoque/produtos', async (req, res) => {
  // Usuário já foi validado pelo middleware
  try {
    const produtos = await getEstoqueProdutos(req.user.userId);
    res.json({
      success: true,
      produtos,
      total: produtos.length,
      user: req.user.userId
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/estoque/adicionar', async (req, res) => {
  try {
    const { nome, quantidade, preco } = req.body;
    const produto = await adicionarProduto({
      nome,
      quantidade,
      preco,
      userId: req.user.userId
    });
    res.json({ success: true, produto });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== Rota: Gerador de Certificados ==========
app.use('/api/certificados', validatePremiumAccess({
  automationId: 'gerador-certificados',
  automationName: 'Gerador de Certificados Profissionais',
  customErrorMessage: 'A geração em massa de certificados é exclusiva do plano Premium.'
}));

app.post('/api/certificados/gerar', async (req, res) => {
  try {
    const { template, participantes, evento } = req.body;
    
    if (!Array.isArray(participantes) || participantes.length === 0) {
      return res.status(400).json({
        error: 'Lista de participantes é obrigatória'
      });
    }
    
    // Verificar limite de requests
    if (participantes.length > req.user.remainingRequests) {
      return res.status(402).json({
        error: 'Limite de requests excedido',
        message: `Você pode gerar ${req.user.remainingRequests} certificados este mês.`,
        upgradeUrl: 'https://zanvexis.com/planos?reason=request_limit'
      });
    }
    
    const certificados = await gerarCertificados({
      template,
      participantes,
      evento,
      userId: req.user.userId
    });
    
    res.json({
      success: true,
      certificados,
      total: certificados.length,
      remainingRequests: req.user.remainingRequests - certificados.length
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== Rota Pública: Status da API ==========
app.get('/api/status', async (req, res) => {
  const apiKey = extractApiKey(req);
  const isPremium = apiKey ? await isPremiumUser(apiKey) : false;
  
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    userPlan: isPremium ? 'premium' : 'free',
    availableEndpoints: {
      public: ['/api/status'],
      premium: [
        '/api/estoque',
        '/api/certificados',
        '/api/analytics',
        '/api/chatbot-ia'
      ]
    }
  });
});

// ========== EXEMPLO 4: Middleware Condicional ==========
/**
 * Automação que tem funcionalidades free E premium
 */
app.get('/api/landing-pages', async (req, res) => {
  const apiKey = extractApiKey(req);
  const isPremium = apiKey ? await isPremiumUser(apiKey) : false;
  
  try {
    // Funcionalidade básica (sempre disponível)
    const basicTemplates = await getBasicTemplates();
    
    let response = {
      success: true,
      templates: basicTemplates,
      plan: isPremium ? 'premium' : 'free'
    };
    
    // Funcionalidades premium
    if (isPremium) {
      const premiumTemplates = await getPremiumTemplates();
      const aiSuggestions = await getAISuggestions(req.query.niche);
      
      response.templates = [...basicTemplates, ...premiumTemplates];
      response.aiSuggestions = aiSuggestions;
      response.customization = true;
    } else {
      response.upgradeMessage = 'Upgrade para Premium e acesse 50+ templates exclusivos + IA';
      response.upgradeUrl = 'https://zanvexis.com/planos?upgrade=landing-pages&reason=premium_features';
    }
    
    res.json(response);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== EXEMPLO 5: WebSocket Protegido ==========
/**
 * WebSocket para automações em tempo real
 */
const { Server } = require('socket.io');
const io = new Server(3001, {
  cors: { origin: "*" }
});

io.use(async (socket, next) => {
  try {
    const apiKey = socket.handshake.auth.token || socket.handshake.query.token;
    
    if (!apiKey) {
      return next(new Error('API Key required'));
    }
    
    const isPremium = await isPremiumUser(apiKey);
    
    if (!isPremium) {
      return next(new Error('Premium subscription required'));
    }
    
    socket.user = { apiKey: apiKey.substring(0, 12) + '...', isPremium: true };
    next();
    
  } catch (error) {
    next(new Error('Authentication failed'));
  }
});

io.on('connection', (socket) => {
  console.log('Premium user connected:', socket.user);
  
  socket.on('start-automation', async (data) => {
    // Executar automação em tempo real
    const result = await executeRealtimeAutomation(data);
    socket.emit('automation-result', result);
  });
});

// ========== Funções auxiliares (simuladas) ==========
async function getEstoqueProdutos(userId) {
  return [
    { id: 1, nome: 'Produto A', quantidade: 50, preco: 29.99 },
    { id: 2, nome: 'Produto B', quantidade: 30, preco: 49.99 }
  ];
}

async function adicionarProduto(produto) {
  return { id: Date.now(), ...produto, createdAt: new Date() };
}

async function gerarCertificados({ template, participantes, evento, userId }) {
  return participantes.map(participante => ({
    id: `cert_${Date.now()}_${Math.random()}`,
    participante,
    evento,
    template,
    url: `https://certificates.zanvexis.com/${Date.now()}`,
    createdAt: new Date()
  }));
}

async function getBasicTemplates() {
  return [
    { id: 1, name: 'Template Básico', type: 'basic' },
    { id: 2, name: 'Template Simples', type: 'basic' }
  ];
}

async function getPremiumTemplates() {
  return [
    { id: 3, name: 'Template Premium Pro', type: 'premium' },
    { id: 4, name: 'Template IA Avançado', type: 'premium' }
  ];
}

async function getAISuggestions(niche) {
  return [`Otimize para ${niche}`, 'Use cores contrastantes', 'Adicione call-to-action'];
}

async function executeRealtimeAutomation(data) {
  return { success: true, result: 'Automação executada', timestamp: new Date() };
}

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`🔐 Todas as rotas premium protegidas com middleware Zanvexis`);
});

module.exports = app;


