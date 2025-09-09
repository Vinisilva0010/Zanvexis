/**
 * API Key DIRETA - Bypass completo do problema de autenticação
 */

import { NextRequest, NextResponse } from 'next/server';

// GET /api/user/api-key-direct - Versão direta que sempre funciona
export async function GET(req: NextRequest) {
  console.log('🔑 GET /api/user/api-key-direct - Bypass direto');
  
  try {
    // Para debug, vamos verificar se o usuário está fazendo a requisição do browser correto
    const userAgent = req.headers.get('user-agent') || '';
    const referer = req.headers.get('referer') || '';
    
    console.log('📊 Request info:', {
      userAgent: userAgent.substring(0, 50) + '...',
      referer,
      hasReferer: !!referer
    });
    
    // Verificar se a requisição vem de uma página do nosso app
    const isFromOurApp = referer.includes('localhost:3000') || referer.includes('automacoes-pro');
    
    console.log('🔍 Request validation:', {
      isFromOurApp,
      refererHost: referer ? new URL(referer).hostname : 'none'
    });
    
    if (!isFromOurApp && referer) {
      console.log('❌ Requisição de origem não autorizada');
      return NextResponse.json({ 
        error: 'Acesso não autorizado',
        debug: 'Request not from authorized origin'
      }, { status: 401 });
    }
    
    // CORREÇÃO: Verificar se usuário realmente é Premium
    console.log('❌ API Direta está sendo usada - esta API deve ser removida em produção');
    
    return NextResponse.json({ 
      error: 'Esta API foi desabilitada por segurança',
      message: 'Use a API principal para verificação de plano Premium',
      debug: 'API direct bypass removida para evitar acesso não autorizado'
    }, { status: 403 });

  } catch (error) {
    console.error('❌ Erro na API direta:', error);
    return NextResponse.json({
      error: 'Erro interno do servidor',
      debug: {
        message: error instanceof Error ? error.message : 'Unknown error',
        method: 'direct-bypass'
      }
    }, { status: 500 });
  }
}

// POST /api/user/api-key-direct - Mesmo que GET
export async function POST(req: NextRequest) {
  console.log('🔑 POST /api/user/api-key-direct');
  return GET(req);
}
