/**
 * Endpoint administrativo para sincronizar status premium
 * Para casos onde o webhook falhou ou há inconsistências
 * POST /api/admin/sync-premium
 */

import { NextRequest, NextResponse } from 'next/server';
import { clerkClient } from '@clerk/nextjs/server';
import { stripe } from '@/lib/stripe-server';

export async function POST(req: NextRequest) {
  console.log('🔧 ADMIN SYNC - Sincronização forçada de status premium');
  
  try {
    const body = await req.json();
    const { email, action } = body;

    console.log('📧 Sincronizando usuário:', email);
    console.log('🎯 Ação:', action);

    if (!email) {
      return NextResponse.json({ 
        error: 'Email é obrigatório' 
      }, { status: 400 });
    }

    // Buscar usuário no Clerk
    const users = await clerkClient.users.getUserList({
      emailAddress: [email]
    });

    if (users.length === 0) {
      return NextResponse.json({ 
        error: 'Usuário não encontrado no Clerk',
        email 
      }, { status: 404 });
    }

    const user = users[0];
    console.log('👤 Usuário encontrado:', user.id);

    // Buscar informações no Stripe
    let stripeData = null;
    try {
      const customers = await stripe.customers.list({
        email: email,
        limit: 1
      });

      if (customers.data.length > 0) {
        const customer = customers.data[0];
        
        // Buscar assinaturas ativas
        const subscriptions = await stripe.subscriptions.list({
          customer: customer.id,
          status: 'active',
          limit: 10
        });

        stripeData = {
          customerId: customer.id,
          customerCreated: new Date(customer.created * 1000).toISOString(),
          subscriptions: subscriptions.data.map(sub => ({
            id: sub.id,
            status: sub.status,
            currentPeriodStart: new Date(sub.current_period_start * 1000).toISOString(),
            currentPeriodEnd: new Date(sub.current_period_end * 1000).toISOString(),
            planName: sub.items.data[0]?.price?.nickname || 'Premium'
          }))
        };

        console.log('💳 Dados do Stripe encontrados:', stripeData);
      }
    } catch (stripeError) {
      console.log('⚠️ Erro ao buscar dados no Stripe:', stripeError);
    }

    // Determinar se deve ser premium
    const shouldBePremium = stripeData && stripeData.subscriptions.length > 0;

    if (action === 'sync' || action === 'force_premium') {
      const premiumMetadata = {
        plan: 'premium',
        subscription: 'premium',
        stripeCustomerId: stripeData?.customerId,
        stripeSubscriptionId: stripeData?.subscriptions[0]?.id,
        planActivatedAt: new Date().toISOString(),
        paymentStatus: 'completed',
        planName: stripeData?.subscriptions[0]?.planName || 'Professional',
        syncedAt: new Date().toISOString(),
        syncMethod: 'admin_manual'
      };

      // Atualizar metadados
      await clerkClient.users.updateUserMetadata(user.id, {
        publicMetadata: {
          ...user.publicMetadata,
          ...premiumMetadata
        },
        privateMetadata: {
          ...user.privateMetadata,
          ...premiumMetadata
        }
      });

      console.log('✅ Usuário sincronizado como Premium');

      return NextResponse.json({
        success: true,
        message: 'Usuário sincronizado com sucesso',
        user: {
          id: user.id,
          email: email,
          plan: 'premium',
          syncedAt: new Date().toISOString()
        },
        stripe: stripeData,
        metadata: premiumMetadata
      });

    } else if (action === 'check') {
      // Apenas verificar status
      return NextResponse.json({
        user: {
          id: user.id,
          email: email,
          currentPlan: user.publicMetadata?.plan || 'free',
          publicMetadata: user.publicMetadata,
          privateMetadata: user.privateMetadata
        },
        stripe: stripeData,
        shouldBePremium,
        recommendation: shouldBePremium && user.publicMetadata?.plan !== 'premium' 
          ? 'sync_required' 
          : 'no_action_needed'
      });
    }

    return NextResponse.json({ 
      error: 'Ação inválida. Use: check, sync, ou force_premium' 
    }, { status: 400 });

  } catch (error) {
    console.error('❌ Erro na sincronização:', error);
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}

// GET para listar usuários com problemas de sincronização
export async function GET(req: NextRequest) {
  console.log('🔍 ADMIN SYNC - Verificação de usuários com problemas');
  
  try {
    // Esta é uma operação custosa, então limite o uso
    const url = new URL(req.url);
    const adminKey = url.searchParams.get('key');
    
    if (adminKey !== 'admin_sync_2024') {
      return NextResponse.json({ 
        error: 'Acesso negado' 
      }, { status: 403 });
    }

    // Buscar primeiros 50 usuários
    const users = await clerkClient.users.getUserList({
      limit: 50
    });

    const problemUsers = [];

    for (const user of users) {
      const email = user.emailAddresses[0]?.emailAddress;
      if (!email) continue;

      // Verificar se tem dados no Stripe mas não está marcado como premium
      try {
        const customers = await stripe.customers.list({
          email: email,
          limit: 1
        });

        if (customers.data.length > 0) {
          const subscriptions = await stripe.subscriptions.list({
            customer: customers.data[0].id,
            status: 'active',
            limit: 1
          });

          const hasActiveSubscription = subscriptions.data.length > 0;
          const isMarkedAsPremium = user.publicMetadata?.plan === 'premium';

          if (hasActiveSubscription && !isMarkedAsPremium) {
            problemUsers.push({
              userId: user.id,
              email: email,
              hasActiveSubscription: true,
              isMarkedAsPremium: false,
              stripeCustomerId: customers.data[0].id,
              subscriptionId: subscriptions.data[0]?.id,
              issue: 'has_subscription_but_not_premium'
            });
          }
        }
      } catch (stripeError) {
        // Ignorar erros de usuários específicos
      }
    }

    return NextResponse.json({
      totalUsers: users.length,
      problemUsers: problemUsers.length,
      users: problemUsers
    });

  } catch (error) {
    console.error('❌ Erro na verificação:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' }, 
      { status: 500 }
    );
  }
}
