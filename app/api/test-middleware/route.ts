/**
 * Endpoint de teste para verificar se o middleware está funcionando
 * GET /api/test-middleware
 */

import { NextRequest, NextResponse } from 'next/server';

// Para testar o middleware JavaScript em um projeto TypeScript,
// vamos criar uma versão simplificada em TypeScript
export async function GET(request: NextRequest) {
  try {
    console.log('🧪 Endpoint de teste chamado');
    
    // Simular extração de API Key
    const apiKey = extractApiKey(request);
    
    if (!apiKey) {
      return NextResponse.json({
        error: 'API Key Required',
        message: 'Para testar o middleware, adicione ?token=zx_test_123 ou header x-api-key',
        testUrl: `${request.nextUrl.origin}/api/test-middleware?token=zx_test_premium_valid`,
        instructions: 'Use zx_test_premium_valid para simular usuário premium'
      }, { status: 402 });
    }
    
    // Simular validação
    const isValid = await simulateValidation(apiKey);
    
    if (!isValid.valid) {
      return NextResponse.json({
        error: 'Invalid API Key',
        message: isValid.message,
        validTestKeys: [
          'zx_test_premium_valid',
          'zx_test_free_valid'
        ]
      }, { status: 402 });
    }
    
    // Sucesso
    return NextResponse.json({
      success: true,
      message: '✅ Middleware funcionando corretamente!',
      user: {
        plan: isValid.isPremium ? 'premium' : 'free',
        remainingRequests: isValid.remainingRequests
      },
      middleware: 'Zanvexis Auth System',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Erro no teste:', error);
    return NextResponse.json({
      error: 'Test Error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

function extractApiKey(request: NextRequest): string | null {
  // 1. Header x-api-key
  let apiKey = request.headers.get('x-api-key');
  
  // 2. Authorization Bearer
  if (!apiKey) {
    const auth = request.headers.get('authorization');
    if (auth?.startsWith('Bearer ')) {
      apiKey = auth.substring(7);
    }
  }
  
  // 3. Query parameter
  if (!apiKey) {
    apiKey = request.nextUrl.searchParams.get('token');
  }
  
  return apiKey;
}

async function simulateValidation(apiKey: string) {
  // Simular diferentes cenários de teste
  if (apiKey === 'zx_test_premium_valid') {
    return {
      valid: true,
      isPremium: true,
      remainingRequests: 9500,
      message: 'Premium user validated'
    };
  }
  
  if (apiKey === 'zx_test_free_valid') {
    return {
      valid: true,
      isPremium: false,
      remainingRequests: 10,
      message: 'Free user validated'
    };
  }
  
  if (apiKey.startsWith('zx_test_')) {
    return {
      valid: false,
      isPremium: false,
      remainingRequests: 0,
      message: 'Test API Key inválida. Use zx_test_premium_valid ou zx_test_free_valid'
    };
  }
  
  return {
    valid: false,
    isPremium: false,
    remainingRequests: 0,
    message: 'API Key inválida. Para teste, use zx_test_premium_valid'
  };
}


