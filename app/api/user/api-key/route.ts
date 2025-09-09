/**
 * API Routes para gerenciamento de API Keys do usuário
 * GET - Obter chave atual, POST - Gerar/regenerar, DELETE - Revogar
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { 
  generateApiKey, 
  getUserApiKey, 
  revokeApiKey, 
  validateApiKeyWithPremium,
  getUsageStats 
} from '../../../../src/services/apiKeyService';
import { checkUserPlan } from '../../../../src/utils/planVerification';

// GET /api/user/api-key - Obter API Key atual do usuário
export async function GET(req: NextRequest) {
  console.log('🔑 GET /api/user/api-key - Obtendo API Key do usuário');
  
  try {
    // Verificar autenticação
    const { userId } = auth();
    if (!userId) {
      console.log('❌ Usuário não autenticado');
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    // Obter dados do usuário
    const user = await currentUser();
    if (!user) {
      console.log('❌ Dados do usuário não encontrados');
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }

    // Verificar se é premium
    const userPlan = checkUserPlan(user);
    if (userPlan !== 'premium') {
      console.log('⚠️ Usuário não é premium');
      return NextResponse.json({ 
        error: 'API Key disponível apenas para usuários Premium',
        isPremium: false,
        currentPlan: userPlan
      }, { status: 403 });
    }

    // Buscar API Key existente
    const existingKey = getUserApiKey(userId);
    
    if (!existingKey) {
      console.log('📝 Usuário premium sem API Key');
      return NextResponse.json({
        hasApiKey: false,
        isPremium: true,
        message: 'Nenhuma API Key encontrada. Use POST para gerar uma nova.'
      });
    }

    // Validar e obter estatísticas da key
    const validation = await validateApiKeyWithPremium(existingKey, user);
    const stats = getUsageStats(userId);

    console.log('✅ API Key encontrada e validada');
    
    return NextResponse.json({
      hasApiKey: true,
      isPremium: true,
      apiKey: existingKey,
      keyInfo: {
        created: validation.keyCreated,
        lastUsed: validation.lastUsed,
        usageCount: validation.usageCount,
        remainingRequests: validation.remainingRequests,
        monthlyLimit: validation.monthlyLimit,
        planExpiry: validation.planExpiry
      },
      usage: stats
    });

  } catch (error) {
    console.error('❌ Erro ao obter API Key:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' }, 
      { status: 500 }
    );
  }
}

// POST /api/user/api-key - Gerar nova API Key ou regenerar
export async function POST(req: NextRequest) {
  console.log('🔑 POST /api/user/api-key - Gerando nova API Key');
  
  try {
    // Verificar autenticação
    const { userId } = auth();
    if (!userId) {
      console.log('❌ Usuário não autenticado');
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    // Obter dados do usuário
    const user = await currentUser();
    if (!user) {
      console.log('❌ Dados do usuário não encontrados');
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }

    // Verificar se é premium
    const userPlan = checkUserPlan(user);
    if (userPlan !== 'premium') {
      console.log('⚠️ Usuário não premium tentou gerar API Key');
      return NextResponse.json({ 
        error: 'API Key disponível apenas para usuários Premium',
        isPremium: false,
        currentPlan: userPlan,
        upgradeUrl: '/planos?reason=api_key'
      }, { status: 403 });
    }

    // Obter metadata da requisição
    const userAgent = req.headers.get('user-agent') || 'Unknown';
    const forwarded = req.headers.get('x-forwarded-for');
    const ipAddress = forwarded ? forwarded.split(',')[0] : 'Unknown';

    const metadata = {
      userAgent,
      ipAddress,
      generatedBy: 'user_request',
      userEmail: user.emailAddresses[0]?.emailAddress
    };

    // Gerar nova API Key
    const newApiKey = generateApiKey(userId, metadata);
    
    // Validar a nova key
    const validation = await validateApiKeyWithPremium(newApiKey, user);
    
    console.log('✅ Nova API Key gerada com sucesso');
    
    return NextResponse.json({
      success: true,
      message: 'API Key gerada com sucesso',
      apiKey: newApiKey,
      keyInfo: {
        created: validation.keyCreated,
        remainingRequests: validation.remainingRequests,
        monthlyLimit: validation.monthlyLimit,
        planExpiry: validation.planExpiry
      },
      usage: {
        totalUsage: 0,
        lastUsed: null
      }
    }, { status: 201 });

  } catch (error) {
    console.error('❌ Erro ao gerar API Key:', error);
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}

// DELETE /api/user/api-key - Revogar API Key atual
export async function DELETE(req: NextRequest) {
  console.log('🗑️ DELETE /api/user/api-key - Revogando API Key');
  
  try {
    // Verificar autenticação
    const { userId } = auth();
    if (!userId) {
      console.log('❌ Usuário não autenticado');
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    // Verificar se usuário tem API Key
    const existingKey = getUserApiKey(userId);
    if (!existingKey) {
      console.log('⚠️ Usuário não tem API Key para revogar');
      return NextResponse.json({
        error: 'Nenhuma API Key ativa encontrada',
        hasApiKey: false
      }, { status: 404 });
    }

    // Revogar a key
    const revoked = revokeApiKey(userId);
    
    if (!revoked) {
      console.log('❌ Falha ao revogar API Key');
      return NextResponse.json({
        error: 'Falha ao revogar API Key'
      }, { status: 500 });
    }

    console.log('✅ API Key revogada com sucesso');
    
    return NextResponse.json({
      success: true,
      message: 'API Key revogada com sucesso',
      revokedKey: existingKey.substring(0, 20) + '...', // Não retornar key completa
      revokedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Erro ao revogar API Key:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' }, 
      { status: 500 }
    );
  }
}

// PUT /api/user/api-key - Regenerar API Key (mesmo que POST mas semanticamente diferente)
export async function PUT(req: NextRequest) {
  console.log('🔄 PUT /api/user/api-key - Regenerando API Key');
  
  // Reutilizar lógica do POST mas com log diferente
  return POST(req);
}


