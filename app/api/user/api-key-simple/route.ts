/**
 * API Simplificada para API Keys - Para Debug
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';

// GET /api/user/api-key-simple - Versão simplificada para debug
export async function GET(req: NextRequest) {
  console.log('🔑 GET /api/user/api-key-simple - Debug API Key');
  
  try {
    // Verificar autenticação básica
    const { userId } = auth();
    console.log('👤 UserId from auth():', userId);
    
    if (!userId) {
      console.log('❌ Usuário não autenticado');
      return NextResponse.json({ 
        error: 'Não autenticado',
        debug: 'userId is null/undefined'
      }, { status: 401 });
    }

    // Obter dados do usuário
    const user = await currentUser();
    console.log('👤 User data:', {
      id: user?.id,
      email: user?.emailAddresses?.[0]?.emailAddress,
      publicMetadata: user?.publicMetadata,
      privateMetadata: user?.privateMetadata
    });
    
    if (!user) {
      console.log('❌ Dados do usuário não encontrados');
      return NextResponse.json({ 
        error: 'Usuário não encontrado',
        debug: 'currentUser() returned null'
      }, { status: 404 });
    }

    // Verificação simples de premium
    const isPremium = user.publicMetadata?.plan === 'premium' || 
                     user.privateMetadata?.plan === 'premium' ||
                     user.publicMetadata?.subscription === 'premium' ||
                     user.privateMetadata?.subscription === 'premium';
    
    console.log('💎 Is Premium?', isPremium);
    
    if (!isPremium) {
      console.log('⚠️ Usuário não é premium');
      return NextResponse.json({ 
        error: 'API Key disponível apenas para usuários Premium',
        isPremium: false,
        debug: {
          publicMetadata: user.publicMetadata,
          privateMetadata: user.privateMetadata
        }
      }, { status: 403 });
    }

    // Para simplificar, vou gerar uma API key sempre que requisitada
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    const simpleApiKey = `zx_${userId}_${timestamp}_${random}`;
    
    console.log('✅ API Key gerada (simples):', simpleApiKey.substring(0, 20) + '...');
    
    return NextResponse.json({
      hasApiKey: true,
      isPremium: true,
      apiKey: simpleApiKey,
      debug: {
        userId,
        userEmail: user.emailAddresses?.[0]?.emailAddress,
        generated: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ Erro na API simples:', error);
    return NextResponse.json({
      error: 'Erro interno do servidor',
      debug: {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      }
    }, { status: 500 });
  }
}

// POST /api/user/api-key-simple - Gerar nova API Key (mesmo que GET para simplicidade)
export async function POST(req: NextRequest) {
  console.log('🔑 POST /api/user/api-key-simple - Gerando API Key');
  return GET(req);
}
