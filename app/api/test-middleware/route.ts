/**
 * Endpoint de teste para verificar se o middleware está funcionando
 * GET /api/test-middleware
 */

import { NextRequest, NextResponse } from 'next/server';

// Para testar o middleware JavaScript em um projeto TypeScript,
// vamos criar uma versão simplificada em TypeScript
export async function GET() {
  try {
    console.log('🧪 Endpoint de teste chamado');
    
    // Versão estática para produção (sem acessar request)
    return NextResponse.json({
      success: true,
      message: '✅ API de teste funcionando!',
      status: 'healthy',
      middleware: 'Zanvexis Auth System',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      note: 'Versão estática para produção - teste específico de API Key deve usar outras rotas'
    });
    
  } catch (error) {
    console.error('❌ Erro no teste:', error);
    return NextResponse.json({
      error: 'Test Error',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

// Funções removidas para versão estática de produção


