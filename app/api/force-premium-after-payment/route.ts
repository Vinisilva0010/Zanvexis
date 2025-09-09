/**
 * API para FORÇAR upgrade Premium após pagamento
 * Chamada automaticamente pelo frontend após checkout bem-sucedido
 * GARANTE que TODO cliente tenha acesso imediato
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { createClerkClient } from '@clerk/backend';

export async function POST(req: NextRequest) {
  console.log('🚀 === FORÇA PREMIUM APÓS PAGAMENTO ===');
  console.log('📅 Timestamp:', new Date().toISOString());
  
  try {
    // Verificar autenticação
    const { userId } = auth();
    if (!userId) {
      console.log('❌ Usuário não autenticado');
      return NextResponse.json({ 
        error: 'Usuário não autenticado',
        action: 'redirect_to_login'
      }, { status: 401 });
    }

    console.log('👤 UserId:', userId);

    // Obter dados do pagamento do body
    const body = await req.json();
    const { 
      sessionId, 
      customerId, 
      subscriptionId,
      planName = 'Premium',
      amount,
      currency = 'BRL'
    } = body;

    console.log('💳 Dados do pagamento:', {
      sessionId,
      customerId,
      subscriptionId,
      planName,
      amount,
      currency
    });

    // Usar createClerkClient para garantir funcionamento
    const clerk = createClerkClient({
      secretKey: process.env.CLERK_SECRET_KEY,
    });

    // Buscar usuário atual
    const user = await clerk.users.getUser(userId);
    const userEmail = user.emailAddresses?.[0]?.emailAddress;

    console.log('📧 Email do usuário:', userEmail);

    // Verificar se já é premium
    const currentPlan = user.publicMetadata?.plan || user.privateMetadata?.plan;
    const currentPaymentStatus = user.publicMetadata?.paymentStatus || user.privateMetadata?.paymentStatus;

    console.log('📊 Status atual:', {
      currentPlan,
      currentPaymentStatus,
      publicMetadata: user.publicMetadata,
      privateMetadata: user.privateMetadata
    });

    // Preparar metadados premium COMPLETOS
    const now = new Date().toISOString();
    const premiumMetadata = {
      // Plano
      plan: 'premium',
      subscription: 'premium',
      
      // Status
      paymentStatus: 'completed',
      planActivatedAt: now,
      lastUpdatedAt: now,
      
      // Stripe
      stripeCustomerId: customerId || `force_${Date.now()}`,
      stripeSubscriptionId: subscriptionId || null,
      stripeSessionId: sessionId || null,
      
      // Pagamento
      lastPaymentAmount: amount || 0,
      currency: currency,
      planName: planName,
      
      // Sistema
      upgradeMethod: 'force-after-payment',
      forceUpgradeReason: 'guarantee-access-after-payment',
      
      // Backup fields
      isPremium: true,
      premiumActive: true,
      premiumUser: true,
      isActive: true
    };

    console.log('💎 Metadados premium:', premiumMetadata);

    // Atualizar usuário COM TODOS OS CAMPOS
    const updatedUser = await clerk.users.updateUser(userId, {
      publicMetadata: {
        ...user.publicMetadata,
        ...premiumMetadata
      },
      privateMetadata: {
        ...user.privateMetadata,
        ...premiumMetadata
      }
    });

    console.log('✅ Usuário atualizado!');
    console.log('🎉 Public metadata final:', updatedUser.publicMetadata);
    console.log('🔐 Private metadata final:', updatedUser.privateMetadata);

    // Verificar se a atualização funcionou
    const verificationUser = await clerk.users.getUser(userId);
    const isPremiumNow = verificationUser.publicMetadata?.plan === 'premium' ||
                        verificationUser.privateMetadata?.plan === 'premium' ||
                        verificationUser.publicMetadata?.paymentStatus === 'completed';

    console.log('🔍 Verificação final:', {
      isPremiumNow,
      publicPlan: verificationUser.publicMetadata?.plan,
      privatePlan: verificationUser.privateMetadata?.plan,
      paymentStatus: verificationUser.publicMetadata?.paymentStatus
    });

    return NextResponse.json({
      success: true,
      message: 'Premium forçado com sucesso após pagamento',
      data: {
        userId,
        userEmail,
        planActivatedAt: now,
        method: 'force-after-payment',
        isPremiumNow,
        sessionId,
        customerId,
        metadata: premiumMetadata
      }
    });

  } catch (error) {
    console.error('❌ Erro ao forçar premium:', error);
    
    return NextResponse.json({
      error: 'Erro ao ativar plano Premium',
      details: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
      action: 'contact_support'
    }, { status: 500 });
  }
}
