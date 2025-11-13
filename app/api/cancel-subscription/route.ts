import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { stripe } from '@/lib/stripe-server'
import { clerkClient } from '@clerk/nextjs/server'
import { sendSubscriptionCancellationEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  console.log('🚫 API cancel-subscription chamada')
  
  try {
    // Verificar autenticação
    const authResult = await auth()
    const userId = authResult.userId
    
    if (!userId) {
      return NextResponse.json({ 
        error: 'Não autenticado' 
      }, { status: 401 })
    }

    // Obter dados do usuário
    const user = await currentUser()
    const userEmail = user?.emailAddresses[0]?.emailAddress
    
    if (!userEmail) {
      return NextResponse.json({ 
        error: 'Email do usuário não encontrado' 
      }, { status: 400 })
    }

    // Buscar subscription ID nos metadados do usuário
    const userMetadata = user?.publicMetadata as any
    let subscriptionId = userMetadata?.stripeSubscriptionId
    let customerId = userMetadata?.stripeCustomerId

    console.log('🔍 Buscando subscription:', { subscriptionId, customerId, userEmail })

    // Se não encontrou nos metadados, buscar por customer ID no Stripe
    if (!subscriptionId) {
      // Primeiro, tentar buscar customer por email se não tiver customerId
      if (!customerId && userEmail) {
        try {
          console.log('🔍 Buscando customer por email:', userEmail)
          const customers = await stripe.customers.list({
            email: userEmail,
            limit: 1
          })
          
          if (customers.data.length > 0) {
            customerId = customers.data[0].id
            console.log('✅ Customer encontrado por email:', customerId)
          }
        } catch (error) {
          console.error('❌ Erro ao buscar customer por email:', error)
        }
      }
      
      // Agora buscar subscription por customer ID
      if (customerId) {
        try {
          console.log('🔍 Buscando assinatura por customer ID:', customerId)
          const subscriptions = await stripe.subscriptions.list({
            customer: customerId as string,
            status: 'all',
            limit: 10
          })
          
          // Buscar a primeira subscription ativa ou em trial
          const activeSubscription = subscriptions.data.find(
            sub => sub.status === 'active' || sub.status === 'trialing' || sub.status === 'past_due'
          )
          
          if (activeSubscription) {
            subscriptionId = activeSubscription.id
            console.log('✅ Assinatura encontrada no Stripe:', subscriptionId, 'Status:', activeSubscription.status)
            
            // Salvar nos metadados para próximas buscas
            const clerk = clerkClient()
            await clerk.users.updateUserMetadata(userId, {
              publicMetadata: {
                ...userMetadata,
                stripeSubscriptionId: subscriptionId,
                stripeCustomerId: customerId
              }
            })
          } else if (subscriptions.data.length > 0) {
            // Se não encontrou ativa, usar a primeira
            subscriptionId = subscriptions.data[0].id
            console.log('⚠️ Usando primeira subscription encontrada:', subscriptionId)
          }
        } catch (error) {
          console.error('❌ Erro ao buscar assinatura no Stripe:', error)
        }
      }
    }

    if (!subscriptionId) {
      console.error('❌ Nenhuma assinatura encontrada para:', { userEmail, userId, customerId })
      return NextResponse.json({ 
        error: 'Nenhuma assinatura ativa encontrada. Verifique se você possui uma assinatura ativa.' 
      }, { status: 404 })
    }

    console.log('🔍 Buscando assinatura:', subscriptionId)

    // Buscar assinatura no Stripe
    const subscription = await stripe.subscriptions.retrieve(subscriptionId as string)
    
    if (!subscription) {
      return NextResponse.json({ 
        error: 'Assinatura não encontrada no Stripe' 
      }, { status: 404 })
    }

    // Cancelar assinatura IMEDIATAMENTE (remover acesso na hora)
    const canceledSubscription = await stripe.subscriptions.cancel(subscriptionId as string)

    console.log('✅ Assinatura cancelada imediatamente:', canceledSubscription.id)
    console.log('🚫 Acesso premium removido agora')

    // Buscar informações do plano
    const planName = subscription.items.data[0]?.price?.nickname || 'Professional'
    const cancellationDate = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
    const accessUntil = new Date().toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })

    // Enviar email de cancelamento
    await sendSubscriptionCancellationEmail({
      email: userEmail,
      planName,
      cancellationDate,
      accessUntil
    })

    // REMOVER TODOS os campos premium dos metadados IMEDIATAMENTE
    const clerk = clerkClient()
    await clerk.users.updateUserMetadata(userId, {
      publicMetadata: {
        ...userMetadata,
        // Remover todos os campos que indicam acesso premium
        plan: 'free',
        subscription: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        paymentStatus: null,
        planActivatedAt: null,
        planName: null,
        subscriptionStatus: 'canceled',
        canceledAt: new Date().toISOString()
      },
      privateMetadata: {
        ...(user?.privateMetadata as any || {}),
        // Remover também dos metadados privados
        plan: 'free',
        subscription: null,
        stripeCustomerId: null,
        stripeSubscriptionId: null,
        paymentStatus: null,
        planActivatedAt: null,
        planName: null,
        subscriptionStatus: 'canceled',
        canceledAt: new Date().toISOString()
      }
    })

    console.log('✅ Acesso premium removido imediatamente do usuário:', userId)

    return NextResponse.json({ 
      success: true,
      message: 'Assinatura cancelada e acesso removido imediatamente',
      canceled: true,
      accessRemoved: true
    })

  } catch (error) {
    console.error('❌ Erro ao cancelar assinatura:', error)
    
    return NextResponse.json(
      { 
        error: 'Erro ao cancelar assinatura',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      }, 
      { status: 500 }
    )
  }
}

// GET para verificar status da assinatura
export async function GET(req: NextRequest) {
  try {
    const authResult = await auth()
    const userId = authResult.userId
    
    if (!userId) {
      return NextResponse.json({ 
        error: 'Não autenticado' 
      }, { status: 401 })
    }

    const user = await currentUser()
    const userEmail = user?.emailAddresses[0]?.emailAddress
    const userMetadata = user?.publicMetadata as any
    let subscriptionId = userMetadata?.stripeSubscriptionId
    let customerId = userMetadata?.stripeCustomerId

    // Se não encontrou nos metadados, buscar por customer ID ou email no Stripe
    if (!subscriptionId) {
      // Primeiro, tentar buscar customer por email se não tiver customerId
      if (!customerId && userEmail) {
        try {
          const customers = await stripe.customers.list({
            email: userEmail,
            limit: 1
          })
          
          if (customers.data.length > 0) {
            customerId = customers.data[0].id
          }
        } catch (error) {
          console.error('❌ Erro ao buscar customer:', error)
        }
      }
      
      // Agora buscar subscription por customer ID
      if (customerId) {
        try {
          const subscriptions = await stripe.subscriptions.list({
            customer: customerId as string,
            status: 'all',
            limit: 10
          })
          
          // Buscar a primeira subscription ativa ou em trial
          const activeSubscription = subscriptions.data.find(
            sub => sub.status === 'active' || sub.status === 'trialing' || sub.status === 'past_due'
          )
          
          if (activeSubscription) {
            subscriptionId = activeSubscription.id
          } else if (subscriptions.data.length > 0) {
            subscriptionId = subscriptions.data[0].id
          }
        } catch (error) {
          console.error('❌ Erro ao buscar assinatura:', error)
        }
      }
    }

    if (!subscriptionId) {
      return NextResponse.json({ 
        hasSubscription: false 
      })
    }

    // Buscar assinatura no Stripe
    const subscription = await stripe.subscriptions.retrieve(subscriptionId as string)
    
    return NextResponse.json({
      hasSubscription: true,
      subscriptionId: subscription.id,
      status: subscription.status,
      cancelAtPeriodEnd: subscription.cancel_at_period_end,
      currentPeriodEnd: new Date(subscription.current_period_end * 1000).toISOString(),
      planName: subscription.items.data[0]?.price?.nickname || 'Professional'
    })

  } catch (error) {
    console.error('❌ Erro ao buscar assinatura:', error)
    return NextResponse.json(
      { 
        error: 'Erro ao buscar assinatura',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      }, 
      { status: 500 }
    )
  }
}

