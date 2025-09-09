# 🔑 Sistema de API Keys - Documentação Técnica

## Visão Geral

Sistema completo de autenticação para automações premium no Vercel, integrando com verificação de planos e Stripe.

## Arquitetura

```
Frontend (React) → API Routes (Next.js) → Service Layer → Storage (Map/DB)
                                      ↓
                    Automações Vercel → Endpoint Público (/api/validate-key)
```

## Componentes Criados

### 1. `src/services/apiKeyService.js` - Service Core

**Funções principais:**
- `generateApiKey(userId, metadata)` - Gera nova chave
- `validateApiKey(apiKey)` - Valida chave existente
- `validateApiKeyWithPremium(apiKey, user)` - Validação completa com premium
- `getUserByApiKey(apiKey)` - Busca usuário pela chave
- `revokeApiKey(userId)` - Revoga chave do usuário
- `logKeyUsage(apiKey, action, metadata)` - Auditoria de uso

**Formato das chaves:**
```
zx_${userId}_${timestamp}_${randomHex}
Exemplo: zx_user_2nClc3kbJeDpIthHusI37UOiVhb_1704067200000_a1b2c3d4e5f6g7h8
```

### 2. `app/api/user/api-key/route.ts` - CRUD de API Keys

**Endpoints:**
- `GET /api/user/api-key` - Obter chave do usuário logado
- `POST /api/user/api-key` - Gerar nova chave (premium only)
- `DELETE /api/user/api-key` - Revogar chave atual
- `PUT /api/user/api-key` - Regenerar chave

**Autenticação:** Clerk (servidor-side)
**Autorização:** Apenas usuários Premium

### 3. `app/api/validate-key/[apiKey]/route.ts` - Validação Pública

**Endpoint público:**
- `GET /api/validate-key/[apiKey]` - Validar chave (PÚBLICO)
- `POST /api/validate-key/[apiKey]` - Validação com metadata

**Resposta padrão:**
```json
{
  "valid": true,
  "isPremium": true,
  "userId": "user_xxx",
  "planExpiry": "2024-12-01",
  "keyCreated": "2024-01-15",
  "remainingRequests": 1000,
  "usageCount": 153,
  "monthlyLimit": 10000,
  "lastUsed": "2024-01-20T10:30:00Z"
}
```

### 4. `src/hooks/useApiKey.js` - Hooks para Frontend

**Hook principal:**
```jsx
const {
  apiKey,
  hasApiKey,
  loading,
  generateApiKey,
  revokeApiKey,
  copyApiKey
} = useApiKey();
```

**Hooks especializados:**
- `useCurrentApiKey()` - Apenas a chave atual
- `useApiKeyUsage()` - Estatísticas de uso
- `useApiKeyStatus()` - Status da chave

## Fluxo de Uso

### 1. Usuário Premium Gera API Key

```mermaid
graph TD
    A[Usuário Premium] --> B[Dashboard]
    B --> C[Clica 'Gerar API Key']
    C --> D[POST /api/user/api-key]
    D --> E[Service gera chave única]
    E --> F[Retorna chave para frontend]
    F --> G[Usuário copia chave]
```

### 2. Automação no Vercel Valida Acesso

```mermaid
graph TD
    A[Automação recebe parâmetro ?token=xxx] --> B[GET /api/validate-key/xxx]
    B --> C[Service valida chave]
    C --> D{Chave válida?}
    D -->|Sim| E[Retorna dados do usuário]
    D -->|Não| F[Retorna erro 401]
    E --> G[Automação executa normalmente]
    F --> H[Automação bloqueia acesso]
```

## Segurança

### Validações Implementadas

1. **Formato da chave:** Deve começar com `zx_`
2. **Existência:** Chave deve existir no sistema
3. **Status:** Chave deve estar ativa (não revogada)
4. **Premium:** Usuário deve ter plano Premium válido
5. **Rate limiting:** Cache de 5 minutos para otimização

### Logs de Auditoria

Todas as ações são logadas:
```json
{
  "timestamp": "2024-01-20T10:30:00Z",
  "apiKey": "zx_user_xxx...",
  "action": "KEY_USED",
  "metadata": {
    "userId": "user_xxx",
    "clientIP": "192.168.1.1",
    "userAgent": "Mozilla/5.0..."
  }
}
```

## Integração com Automações

### Exemplo de uso em automação Vercel:

```javascript
// Em uma automação no Vercel
export default async function handler(req, res) {
  const { token } = req.query;
  
  if (!token) {
    return res.status(401).json({ error: 'Token necessário' });
  }
  
  // Validar token
  const validation = await fetch(`https://seuapp.com/api/validate-key/${token}`);
  const authData = await validation.json();
  
  if (!authData.valid || !authData.isPremium) {
    return res.status(403).json({ error: 'Acesso negado' });
  }
  
  // Executar automação premium
  const result = await executeAutomation(authData.userId);
  res.json(result);
}
```

### URL de acesso às automações:

```
https://automacao.vercel.app/api/analytics?token=zx_user_xxx_1704067200000_a1b2c3d4
```

## Limitações e Quotas

- **Requests por mês:** 10.000 (configurável)
- **Chaves por usuário:** 1 (pode regenerar)
- **Validade:** 30 dias (configurável)
- **Cache de validação:** 5 minutos

## Desenvolvimento

### Configuração Local

1. **Variáveis de ambiente (.env.local):**
```env
# Clerk (já existente)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Stripe (já existente)
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

2. **Testar sistema:**
```bash
npm run dev
# Acessar: http://localhost:3000/api-key-demo
```

### Endpoints para teste:

- **Gerar chave:** `POST /api/user/api-key`
- **Validar chave:** `GET /api/validate-key/zx_test_key`
- **Dashboard:** `/dashboard` (componente ApiKeyDashboard)

## Migração para Banco de Dados

Atualmente usa Map em memória. Para produção, substituir por:

### 1. Prisma Schema (exemplo):

```prisma
model ApiKey {
  id          String   @id @default(cuid())
  apiKey      String   @unique
  userId      String
  isActive    Boolean  @default(true)
  usageCount  Int      @default(0)
  createdAt   DateTime @default(now())
  lastUsed    DateTime?
  revokedAt   DateTime?
  metadata    Json?
  
  @@map("api_keys")
}

model ApiKeyUsage {
  id        String   @id @default(cuid())
  apiKey    String
  action    String
  metadata  Json?
  createdAt DateTime @default(now())
  
  @@map("api_key_usage")
}
```

### 2. Substituir funções do service:

```javascript
// Antes (Map)
const keyData = API_KEYS_STORAGE.get(apiKey);

// Depois (Prisma)
const keyData = await prisma.apiKey.findUnique({
  where: { apiKey }
});
```

## Monitoramento

### Métricas recomendadas:

1. **Chaves geradas por dia**
2. **Requests de validação por minuto**
3. **Taxa de erro de validação**
4. **Uso por usuário (top 10)**
5. **Tentativas de acesso negado**

### Alertas sugeridos:

1. **Alto número de validações falhadas** (possível ataque)
2. **Usuário próximo do limite mensal**
3. **Erro na geração de chaves**
4. **Cache hit rate baixo**

## FAQ

### Como funciona a integração com Stripe?

O sistema verifica o plano do usuário usando as funções já existentes (`checkUserPlan`). Quando o webhook do Stripe confirma uma assinatura, o usuário automaticamente pode gerar API Keys.

### Posso ter múltiplas API Keys?

Atualmente, apenas 1 chave por usuário. Ao gerar uma nova, a anterior é revogada automaticamente.

### Como renovar uma chave expirada?

Use a função `regenerateApiKey()` no hook ou chame `POST /api/user/api-key` novamente.

### As automações precisam ser modificadas?

Sim, devem incluir validação do token conforme exemplo acima.

### Como funciona o cache?

Validações são cacheadas por 5 minutos por chave para reduzir latência e carga no sistema.

---

**Sistema implementado com sucesso! 🎉**


