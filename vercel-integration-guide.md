# 🛡️ Guia de Integração - Proteção de Automações Vercel

Sistema completo para proteger automações hospedadas no Vercel usando API Keys da Zanvexis.

## 📁 Arquivos Criados

### 1. `middleware/auth.js` - Middleware Principal
- ✅ **Validação de API Keys** via endpoint Zanvexis
- ✅ **Rate limiting** por IP (100 requests/minuto)
- ✅ **Cache inteligente** (5 minutos)
- ✅ **Múltiplas fontes**: header, query, body
- ✅ **Páginas de erro** HTML e JSON
- ✅ **Timeout** configurável (10s)

### 2. `exemplo-automacao-protegida.js` - Exemplos de Uso
- ✅ **Next.js App Router** (route.js)
- ✅ **Vercel Functions** (api/endpoint.js)
- ✅ **Express.js** completo
- ✅ **WebSocket** protegido
- ✅ **Middleware condicional** (free + premium)

### 3. `error-pages.js` - Páginas de Erro
- ✅ **5 tipos de erro** com designs únicos
- ✅ **Responsivas** e acessíveis
- ✅ **Tema cyberpunk** consistente
- ✅ **JSON + HTML** automático
- ✅ **Countdown timer** para rate limit

## 🚀 Como Usar

### Instalação Rápida

```bash
# 1. Copiar arquivos para seu projeto Vercel
cp middleware/auth.js ./middleware/
cp error-pages.js ./lib/
```

### Uso Básico

```javascript
// api/sua-automacao.js
const { validatePremiumAccess } = require('../middleware/auth');

const middleware = validatePremiumAccess({
  automationId: 'sua-automacao-id',
  automationName: 'Sua Automação Premium',
  customErrorMessage: 'Esta automação é exclusiva para Premium'
});

export default function handler(req, res) {
  middleware(req, res, async () => {
    // Sua lógica aqui - apenas executada se usuário é premium
    res.json({ 
      success: true, 
      user: req.user.userId,
      remainingRequests: req.user.remainingRequests
    });
  });
}
```

### Next.js App Router

```javascript
// app/api/analytics/route.js
import { validatePremiumAccess } from '../../../middleware/auth';

export async function GET(request) {
  return new Promise((resolve) => {
    const middleware = validatePremiumAccess({
      automationId: 'analytics-pro',
      automationName: 'Analytics Pro'
    });
    
    // Converter Request para formato Express
    const req = {
      url: request.url,
      method: request.method,
      headers: Object.fromEntries(request.headers.entries()),
      query: Object.fromEntries(new URL(request.url).searchParams.entries())
    };
    
    const res = {
      status: (code) => ({ 
        json: (data) => resolve(Response.json(data, { status: code }))
      })
    };
    
    middleware(req, res, async () => {
      const result = await executeAnalytics();
      resolve(Response.json({ success: true, data: result }));
    });
  });
}
```

## 🔧 Configuração

### Variáveis de Ambiente

```env
# .env (no projeto Vercel)
ZANVEXIS_API_URL=https://zanvexis.com
NODE_ENV=production
```

### Opções do Middleware

```javascript
validatePremiumAccess({
  // ID único da automação
  automationId: 'analytics-pro',
  
  // Nome amigável para exibição
  automationName: 'Analytics Pro - IA',
  
  // Plano necessário (padrão: 'premium')
  requiredPlan: 'premium',
  
  // Habilitar rate limiting (padrão: true)
  enableRateLimit: true,
  
  // Mensagem de erro customizada
  customErrorMessage: 'Esta automação requer plano Premium ativo.',
  
  // Pular validação (apenas desenvolvimento)
  skipValidation: process.env.NODE_ENV === 'development'
})
```

## 🛠️ Formas de Passar API Key

### 1. Header (Recomendado)
```javascript
fetch('/api/automacao', {
  headers: {
    'x-api-key': 'zx_user_123_1640995200000_abc123'
  }
});
```

### 2. Authorization Bearer
```javascript
fetch('/api/automacao', {
  headers: {
    'Authorization': 'Bearer zx_user_123_1640995200000_abc123'
  }
});
```

### 3. Query Parameter
```javascript
fetch('/api/automacao?token=zx_user_123_1640995200000_abc123');
```

### 4. Body (POST/PUT)
```javascript
fetch('/api/automacao', {
  method: 'POST',
  body: JSON.stringify({
    token: 'zx_user_123_1640995200000_abc123',
    data: 'seus dados'
  })
});
```

## 📊 Tipos de Resposta

### Sucesso (200)
```json
{
  "success": true,
  "data": { "result": "sua resposta" },
  "user": "user_123"
}
```

### API Key Necessária (402)
```json
{
  "error": "API Key Required",
  "message": "Esta automação requer uma API Key válida",
  "upgradeUrl": "https://zanvexis.com/planos?upgrade=analytics-pro",
  "automationName": "Analytics Pro"
}
```

### Premium Necessário (402)
```json
{
  "error": "Premium Access Required", 
  "message": "Esta automação é exclusiva para usuários Premium",
  "upgradeUrl": "https://zanvexis.com/planos",
  "currentPlan": "free"
}
```

### Rate Limit (429)
```json
{
  "error": "Rate Limit Exceeded",
  "message": "Muitas tentativas. Tente novamente em alguns minutos.",
  "retryAfter": 60
}
```

## 🎨 Páginas de Erro HTML

### Design Responsivo
- ✅ **Mobile-first** responsivo
- ✅ **Tema cyberpunk** consistente com Zanvexis
- ✅ **Gradientes** e animações
- ✅ **CTAs** contextuais para upgrade

### Funcionalidades
- ✅ **Countdown timer** para rate limit
- ✅ **Instruções passo-a-passo** para obter API Key
- ✅ **Comparação de planos** visual
- ✅ **Troubleshooting** automático
- ✅ **Links diretos** para dashboard

## 🔐 Segurança

### Validação Robusta
```javascript
// Verificações implementadas:
✅ Formato da API Key (zx_*)
✅ Existência no sistema Zanvexis
✅ Status Premium ativo
✅ Rate limiting por IP
✅ Timeout de requests (10s)
✅ Cache para performance
```

### Headers de Resposta
```javascript
// Headers adicionados automaticamente:
X-User-Plan: premium
X-Remaining-Requests: 9847
```

### Rate Limiting
```javascript
// Configuração padrão:
100 requests/minuto por IP
Cache de validação: 5 minutos  
Timeout de request: 10 segundos
```

## 📈 Performance

### Cache Inteligente
- **Validações cacheadas** por 5 minutos
- **Limpeza automática** de cache antigo
- **Rate limit cache** com TTL

### Otimizações
- **Timeout configurável** (10s padrão)
- **Parallel requests** não bloqueiam
- **Headers otimizados** para CDN

## 🌐 Endpoints de Validação

### Zanvexis API
```
GET https://zanvexis.com/api/validate-key/[apiKey]
POST https://zanvexis.com/api/validate-key/[apiKey]
```

### Resposta Esperada
```json
{
  "valid": true,
  "isPremium": true,
  "userId": "user_123",
  "remainingRequests": 9847,
  "planExpiry": "2024-12-01",
  "keyCreated": "2024-01-15",
  "lastUsed": "2024-01-20T10:30:00Z"
}
```

## 🚨 Tratamento de Erros

### Fallbacks Automáticos
```javascript
// Se API Zanvexis falhar:
- Retorna erro 503 (Service Unavailable)
- Página HTML explicativa
- Não bloqueia permanentemente
- Log detalhado do erro
```

### Debug e Monitoramento
```javascript
// Logs automáticos:
console.log('🔍 API Key extraction:', { found, source, prefix });
console.log('📊 Resposta da validação:', { status, valid, isPremium });
console.log('✅ Validação bem-sucedida:', { userId, responseTime });
```

## 🔄 Middleware Condicional

### Free + Premium
```javascript
// Funcionalidades diferentes por plano
app.get('/api/templates', async (req, res) => {
  const apiKey = extractApiKey(req);
  const isPremium = await isPremiumUser(apiKey);
  
  const templates = await getBasicTemplates();
  
  if (isPremium) {
    const premiumTemplates = await getPremiumTemplates();
    templates.push(...premiumTemplates);
  }
  
  res.json({ 
    templates, 
    plan: isPremium ? 'premium' : 'free',
    upgradeUrl: isPremium ? null : 'https://zanvexis.com/planos'
  });
});
```

## 📱 Exemplos de Integração

### 1. Analytics Pro
```bash
curl -X GET \
  https://analytics-pro.vercel.app/api/analyze \
  -H 'x-api-key: zx_user_123_1640995200000_abc123' \
  -d '{"data": "csv,data,here"}'
```

### 2. Chatbot IA
```bash
curl -X POST \
  https://chatbot-ia.vercel.app/api/create \
  -H 'Content-Type: application/json' \
  -H 'x-api-key: zx_user_123_1640995200000_abc123' \
  -d '{"prompt": "Chatbot para loja virtual", "style": "professional"}'
```

### 3. Sistema de Estoque
```bash
curl -X GET \
  "https://estoque-system.vercel.app/api/produtos?token=zx_user_123_1640995200000_abc123"
```

## 🎯 URLs de Upgrade Contextuais

### Automático por Automação
```javascript
// Middleware gera URLs específicas:
/planos?upgrade=analytics-pro&reason=premium_required&source=vercel
/planos?upgrade=chatbot-ia&reason=no_api_key&source=vercel
/planos?upgrade=estoque&reason=rate_limit&source=vercel
```

### Página de Planos Detecta
```javascript
// Página de planos em zanvexis.com detecta:
- Destaca plano Professional
- Mostra banner "Para usar Analytics Pro você precisa..."
- Botão "Desbloquear Automação" em vez de "Assinar"
- Após pagamento: redirect para dashboard com contexto
```

## 📋 Checklist de Implementação

### ✅ Configuração Inicial
- [ ] Copiar `middleware/auth.js` para projeto
- [ ] Copiar `error-pages.js` para projeto  
- [ ] Configurar variável `ZANVEXIS_API_URL`
- [ ] Testar conectividade com API Zanvexis

### ✅ Implementação
- [ ] Aplicar middleware nas rotas protegidas
- [ ] Configurar `automationId` único para cada automação
- [ ] Personalizar mensagens de erro
- [ ] Testar com API Key válida e inválida

### ✅ Produção
- [ ] Configurar rate limiting adequado
- [ ] Ajustar timeouts conforme necessário
- [ ] Implementar logging/monitoramento
- [ ] Testar páginas de erro responsivas

## 🆘 Troubleshooting

### Problemas Comuns

#### 1. API Key não encontrada
```javascript
// Verificar se está sendo enviada corretamente:
console.log('Headers:', req.headers);
console.log('Query:', req.query);
console.log('Body:', req.body);
```

#### 2. Timeout na validação
```javascript
// Aumentar timeout se necessário:
const middleware = validatePremiumAccess({
  timeout: 15000 // 15 segundos
});
```

#### 3. Rate limit muito restritivo
```javascript
// Ajustar limites:
CONFIG.RATE_LIMIT_MAX_REQUESTS = 200; // Mais requests
CONFIG.RATE_LIMIT_WINDOW = 120 * 1000; // Janela maior
```

#### 4. Cache causando problemas
```javascript
// Limpar cache se necessário:
validationCache.clear();
rateLimitCache.clear();
```

### Debug Avançado
```javascript
// Habilitar logs detalhados:
process.env.DEBUG_AUTH = 'true';

// Ver todos os logs:
console.log = (...args) => {
  if (process.env.DEBUG_AUTH) {
    originalConsoleLog(...args);
  }
};
```

## 💡 Dicas de Performance

### 1. Cache Local
```javascript
// Implementar cache local na automação:
const localCache = new Map();

function getCachedResult(key, ttl = 300000) { // 5 min
  const cached = localCache.get(key);
  if (cached && Date.now() - cached.timestamp < ttl) {
    return cached.data;
  }
  return null;
}
```

### 2. Batch Requests
```javascript
// Agrupar múltiplas operações:
app.post('/api/batch', middleware, async (req, res) => {
  const { operations } = req.body;
  const results = await Promise.all(
    operations.map(op => executeOperation(op))
  );
  res.json({ results, batchSize: operations.length });
});
```

### 3. WebSocket para Tempo Real
```javascript
// Usar WebSocket para automações longas:
io.use(authMiddleware);
socket.on('start-process', async (data) => {
  const results = [];
  for await (const result of longRunningProcess(data)) {
    socket.emit('progress', result);
    results.push(result);
  }
  socket.emit('complete', results);
});
```

---

## 🎉 Sistema Pronto!

Agora suas automações estão **100% protegidas** e integradas com o sistema Premium da Zanvexis!

### ✅ O que você tem:
- 🛡️ **Middleware robusto** de autenticação
- 🎨 **Páginas de erro** profissionais
- 📊 **Rate limiting** configurável
- ⚡ **Cache inteligente** para performance
- 🔄 **Múltiplos formatos** de API Key
- 📱 **Design responsivo** consistente

### 🚀 Próximos passos:
1. **Deploy** no Vercel
2. **Testar** com usuários reais
3. **Monitorar** uso e performance
4. **Ajustar** limites conforme necessário

**Dúvidas?** Entre em contato: `suporte@zanvexis.com`


