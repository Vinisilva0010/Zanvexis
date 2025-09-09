/**
 * Endpoint PÚBLICO para validação de API Keys
 * Usado pelas automações no Vercel para verificar acesso premium
 * GET /api/validate-key/[apiKey]
 */

import { NextRequest, NextResponse } from 'next/server';
import { validateApiKeyWithPremium, logKeyUsage } from '../../../../src/services/apiKeyService';

// Cache de validações para otimizar performance (5 minutos)
const validationCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutos em ms

// GET /api/validate-key/[apiKey] - Validar API Key (PÚBLICO)
export async function GET(
  req: NextRequest,
  { params }: { params: { apiKey: string } }
) {
  const startTime = Date.now();
  const apiKey = params.apiKey;
  
  console.log('🔍 GET /api/validate-key - Validação pública de API Key');
  
  try {
    // Rate limiting básico por IP
    const clientIP = req.headers.get('x-forwarded-for') || 'unknown';
    const userAgent = req.headers.get('user-agent') || 'unknown';
    
    // Log da tentativa de validação
    console.log('📝 Tentativa de validação:', {
      apiKeyPrefix: apiKey ? apiKey.substring(0, 20) + '...' : 'undefined',
      clientIP,
      userAgent: userAgent.substring(0, 100) // Limitar log
    });

    // Validação básica do formato
    if (!apiKey || typeof apiKey !== 'string') {
      console.log('❌ API Key inválida ou ausente');
      return NextResponse.json({
        valid: false,
        error: 'API Key inválida ou ausente',
        code: 'INVALID_FORMAT'
      }, { status: 400 });
    }

    // Verificar cache primeiro
    const cacheKey = `${apiKey}_${Math.floor(Date.now() / CACHE_DURATION)}`;
    if (validationCache.has(cacheKey)) {
      console.log('⚡ Resultado obtido do cache');
      const cachedResult = validationCache.get(cacheKey);
      
      // Log do uso (mesmo para cache)
      logKeyUsage(apiKey, 'VALIDATION_CACHED', {
        clientIP,
        userAgent,
        responseTime: Date.now() - startTime
      });
      
      return NextResponse.json(cachedResult);
    }

    // Validar API Key com verificação premium
    const validation = await validateApiKeyWithPremium(apiKey);
    
    if (!validation.valid) {
      console.log('❌ API Key inválida:', validation.reason);
      
      const errorResponse = {
        valid: false,
        isPremium: false,
        error: 'API Key inválida',
        reason: validation.reason,
        code: 'INVALID_KEY'
      };
      
      // Log da tentativa falhada
      logKeyUsage(apiKey, 'VALIDATION_FAILED', {
        reason: validation.reason,
        clientIP,
        userAgent,
        responseTime: Date.now() - startTime
      });
      
      return NextResponse.json(errorResponse, { status: 401 });
    }

    // Construir resposta de sucesso
    const successResponse = {
      valid: true,
      isPremium: validation.isPremium,
      userId: validation.userId,
      planExpiry: validation.planExpiry,
      keyCreated: validation.keyCreated,
      remainingRequests: validation.remainingRequests,
      usageCount: validation.usageCount,
      monthlyLimit: validation.monthlyLimit,
      lastUsed: validation.lastUsed,
      validatedAt: new Date().toISOString(),
      // Informações extras para debugging (remover em produção se necessário)
      debug: {
        responseTime: Date.now() - startTime,
        serverTime: new Date().toISOString()
      }
    };

    // Cachear resultado
    validationCache.set(cacheKey, successResponse);
    
    // Limpar cache antigo (manter apenas últimas 1000 entradas)
    if (validationCache.size > 1000) {
      const firstKey = validationCache.keys().next().value;
      validationCache.delete(firstKey);
    }

    // Log da validação bem-sucedida
    logKeyUsage(apiKey, 'VALIDATION_SUCCESS', {
      userId: validation.userId,
      isPremium: validation.isPremium,
      remainingRequests: validation.remainingRequests,
      clientIP,
      userAgent,
      responseTime: Date.now() - startTime
    });

    console.log('✅ Validação bem-sucedida:', {
      valid: true,
      isPremium: validation.isPremium,
      userId: validation.userId,
      remainingRequests: validation.remainingRequests
    });

    return NextResponse.json(successResponse);

  } catch (error) {
    console.error('❌ Erro na validação de API Key:', error);
    
    // Log do erro
    logKeyUsage(apiKey, 'VALIDATION_ERROR', {
      error: error instanceof Error ? error.message : 'Unknown error',
      clientIP,
      userAgent,
      responseTime: Date.now() - startTime
    });

    return NextResponse.json({
      valid: false,
      isPremium: false,
      error: 'Erro interno na validação',
      code: 'INTERNAL_ERROR'
    }, { status: 500 });
  }
}

// POST /api/validate-key/[apiKey] - Validação com metadata adicional
export async function POST(
  req: NextRequest,
  { params }: { params: { apiKey: string } }
) {
  const apiKey = params.apiKey;
  
  console.log('🔍 POST /api/validate-key - Validação com metadata');
  
  try {
    // Obter dados adicionais do body
    const body = await req.json();
    const { 
      automationId, 
      action, 
      metadata = {} 
    } = body;

    // Primeiro fazer validação padrão
    const getResponse = await GET(req, { params });
    const validation = await getResponse.json();

    if (!validation.valid) {
      return getResponse; // Retornar erro da validação padrão
    }

    // Log com informações da automação
    logKeyUsage(apiKey, 'AUTOMATION_ACCESS', {
      userId: validation.userId,
      automationId,
      action,
      ...metadata,
      clientIP: req.headers.get('x-forwarded-for') || 'unknown'
    });

    // Retornar validação com informações extras
    return NextResponse.json({
      ...validation,
      automation: {
        automationId,
        action,
        authorized: validation.isPremium
      }
    });

  } catch (error) {
    console.error('❌ Erro na validação POST:', error);
    
    // Fallback para validação GET
    return GET(req, { params });
  }
}

// OPTIONS para CORS (se necessário para requisições cross-origin)
export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}


