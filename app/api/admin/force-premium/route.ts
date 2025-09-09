/**
 * API para FORÇAR status Premium manualmente
 * USO: Apenas para casos emergenciais quando webhook falha
 */

import { NextRequest, NextResponse } from 'next/server';
import { clerkClient } from '@clerk/nextjs/server';

export async function POST(req: NextRequest) {
  console.log('🚀 === FORÇA PREMIUM MANUAL ===');
  
  try {
    const { userEmail, reason } = await req.json();
    
    if (!userEmail) {
      return NextResponse.json({ 
        error: 'Email do usuário é obrigatório',
        usage: 'POST /api/admin/force-premium com { "userEmail": "email@example.com", "reason": "Pagamento confirmado manualmente" }'
      }, { status: 400 });
    }
    
    console.log('👤 Forçando Premium para:', userEmail);
    console.log('📝 Motivo:', reason);
    
    // Buscar usuário no Clerk
    const users = await clerkClient.users.getUserList({
      emailAddress: [userEmail]
    });
    
    if (users.data.length === 0) {
      console.log('❌ Usuário não encontrado no Clerk');
      return NextResponse.json({ 
        error: 'Usuário não encontrado no Clerk',
        email: userEmail
      }, { status: 404 });
    }
    
    const user = users.data[0];
    console.log('✅ Usuário encontrado:', user.id);
    
    // Preparar metadados premium
    const timestamp = new Date().toISOString();
    const premiumMetadata = {
      plan: 'premium',
      subscription: 'premium',
      planActivatedAt: timestamp,
      paymentStatus: 'completed',
      planName: 'Premium Manual',
      forcedBy: 'admin',
      forcedAt: timestamp,
      forceReason: reason || 'Atualização manual por problema no webhook'
    };
    
    // Atualizar AMBOS os metadados para garantir
    await clerkClient.users.updateUser(user.id, {
      publicMetadata: {
        ...user.publicMetadata,
        ...premiumMetadata
      },
      privateMetadata: {
        ...user.privateMetadata,
        ...premiumMetadata
      }
    });
    
    console.log('🎉 Usuário atualizado para Premium com sucesso!');
    
    return NextResponse.json({
      success: true,
      message: 'Usuário atualizado para Premium com sucesso',
      user: {
        id: user.id,
        email: userEmail,
        updatedAt: timestamp
      },
      metadata: premiumMetadata
    });
    
  } catch (error) {
    console.error('❌ Erro ao forçar Premium:', error);
    return NextResponse.json({
      error: 'Erro interno do servidor',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

// GET para mostrar instruções
export async function GET() {
  return NextResponse.json({
    message: 'API para forçar status Premium manualmente',
    usage: {
      method: 'POST',
      body: {
        userEmail: 'email@exemplo.com',
        reason: 'Motivo da atualização manual'
      }
    },
    warning: 'Use apenas quando o webhook do Stripe falhar'
  });
}

