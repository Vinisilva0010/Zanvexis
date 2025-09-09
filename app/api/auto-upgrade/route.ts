/**
 * API para AUTO-UPGRADE de usuários após pagamento
 * Funciona como backup se o webhook falhar
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { createClerkClient } from '@clerk/backend';

export async function POST(req: NextRequest) {
  console.log('🚀 === AUTO UPGRADE ===');
  
  try {
    // Verificar se usuário está logado
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ 
        error: 'Usuário não autenticado'
      }, { status: 401 });
    }

    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ 
        error: 'Dados do usuário não encontrados'
      }, { status: 404 });
    }

    const userEmail = user.emailAddresses?.[0]?.emailAddress;
    console.log('👤 Auto-upgrade para:', userEmail);

    // Verificar se já é premium
    const isAlreadyPremium = user.publicMetadata?.plan === 'premium' || 
                            user.privateMetadata?.plan === 'premium' ||
                            user.publicMetadata?.paymentStatus === 'completed';

    if (isAlreadyPremium) {
      return NextResponse.json({
        success: true,
        message: 'Usuário já é Premium',
        status: 'already_premium'
      });
    }

    // Obter informações do pagamento do body (vem do frontend após checkout)
    const { stripeSessionId, customerId, subscriptionId } = await req.json();
    
    console.log('💳 Dados do pagamento:', {
      stripeSessionId,
      customerId,
      subscriptionId
    });

    // Usar createClerkClient para garantir funcionamento
    const clerk = createClerkClient({
      secretKey: process.env.CLERK_SECRET_KEY,
    });

    // Metadados premium
    const premiumData = {
      plan: 'premium',
      subscription: 'premium',
      planActivatedAt: new Date().toISOString(),
      paymentStatus: 'completed',
      stripeCustomerId: customerId || 'auto_' + Date.now(),
      stripeSubscriptionId: subscriptionId || null,
      stripeSessionId: stripeSessionId || null,
      upgradeMethod: 'auto-upgrade',
      planName: 'Premium Auto'
    };

    // Atualizar usuário
    await clerk.users.updateUser(userId, {
      publicMetadata: {
        ...user.publicMetadata,
        ...premiumData
      },
      privateMetadata: {
        ...user.privateMetadata,
        ...premiumData
      }
    });

    console.log('🎉 Auto-upgrade concluído!');

    return NextResponse.json({
      success: true,
      message: 'Upgrade para Premium concluído',
      userEmail,
      userId,
      upgradedAt: new Date().toISOString(),
      method: 'auto-upgrade'
    });

  } catch (error) {
    console.error('❌ Erro no auto-upgrade:', error);
    return NextResponse.json({
      error: 'Erro no auto-upgrade',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

