import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe-server'
import { headers } from 'next/headers'
import { clerkClient } from '@clerk/nextjs/server'
import {
  sendSubscriptionConfirmationEmail,
  sendUpcomingRenewalEmail,
  sendSubscriptionCancellationEmail,
  sendPaymentSuccessEmail
} from '@/lib/email'

export async function POST(req: NextRequest) {
  console.log('🎣 Webhook do Stripe recebido!')
  console.log('📅 Timestamp:', new Date().toISOString())
  
  try {
    // Obter body e signature
    const body = await req.text()
    const signature = headers().get('stripe-signature')
    
    console.log('📝 Body length:', body.length)
    console.log('🔏 Signature present:', !!signature)
    
    // Validar signature
    if (!signature) {
      console.error('❌ Signature não encontrada')
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
    }

    // Verificar se webhook secret está configurado
    if (!process.env.STRIPE_WEBHOOK_SECRET) {
      console.error('❌ STRIPE_WEBHOOK_SECRET não configurado')
      return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 })
    }

    console.log('🔐 Validando evento com webhook secret...')
    
    // Construir e validar evento
    const event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )

    console.log('✅ Evento validado com sucesso!')
    console.log('🎯 Tipo do evento:', event.type)
    console.log('🆔 Event ID:', event.id)
    console.log('⏰ Criado em:', new Date(event.created * 1000).toISOString())
    console.log('📦 Dados do evento:', JSON.stringify(event.data.object, null, 2))

    // Processar eventos específicos
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event)
        break
        
      case 'customer.subscription.created':
        await handleSubscriptionCreated(event)
        break
        
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event)
        break
        
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event)
        break
        
      case 'invoice.payment_succeeded':
        await handlePaymentSucceeded(event)
        break
        
      case 'invoice.payment_failed':
        await handlePaymentFailed(event)
        break
        
      case 'invoice.upcoming':
        await handleInvoiceUpcoming(event)
        break
        
      default:
        console.log('⚠️ Evento não tratado:', event.type)
    }

    console.log('🎉 Webhook processado com sucesso!')
    return NextResponse.json({ 
      received: true, 
      eventType: event.type,
      eventId: event.id,
      processed: true 
    })

  } catch (error) {
    console.error('💥 Erro ao processar webhook:', error)
    console.error('📊 Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    })
    
    return NextResponse.json(
      { 
        error: 'Webhook processing failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 400 }
    )
  }
}

// Handler para checkout completado
async function handleCheckoutCompleted(event: any) {
  console.log('🛒 === CHECKOUT COMPLETADO ===')
  const session = event.data.object
  
  console.log('💳 Session ID:', session.id)
  console.log('💰 Amount Total:', session.amount_total / 100, session.currency.toUpperCase())
  console.log('📧 Customer Email:', session.customer_email)
  console.log('🎯 Customer ID:', session.customer)
  console.log('📋 Subscription ID:', session.subscription)
  console.log('🏷️ Metadata:', session.metadata)
  
  try {
    // Buscar usuário no Clerk pelo email
    const userEmail = session.customer_email
    if (userEmail) {
      console.log('🔍 Buscando usuário no Clerk:', userEmail)
      
      // Tentativa múltipla de busca - por email e por metadata
      let users: any[] = []
      
      try {
        // Método 1: Buscar por email
        const clerk = await clerkClient()
        const usersResponse = await clerk.users.getUserList({
          emailAddress: [userEmail]
        })
        users = usersResponse.data || []
        console.log('📧 Busca por email encontrou:', users.length, 'usuários')
      } catch (error) {
        console.log('⚠️ Erro na busca por email:', error)
      }
      
      // Se não encontrou por email, tentar buscar por userId nos metadados
      if (users.length === 0 && session.metadata?.userId) {
        try {
          const clerk = await clerkClient()
          const userById = await clerk.users.getUser(session.metadata.userId)
          if (userById) {
            users = [userById]
            console.log('🆔 Usuário encontrado por ID dos metadados')
          }
        } catch (error) {
          console.log('⚠️ Erro na busca por ID:', error)
        }
      }
      
      if (users.length > 0) {
        const user = users[0]
        console.log('👤 Usuário encontrado:', user.id)
        console.log('📧 Email do usuário:', user.emailAddresses?.[0]?.emailAddress)
        
        // Preparar metadados premium
        const premiumMetadata = {
          plan: 'premium',
          subscription: 'premium',
          stripeCustomerId: session.customer,
          stripeSubscriptionId: session.subscription,
          planActivatedAt: new Date().toISOString(),
          lastPaymentAmount: session.amount_total / 100,
          currency: session.currency.toUpperCase(),
          paymentStatus: 'completed',
          planName: session.metadata?.planName || 'Premium'
        }
        
        // Atualizar metadados do usuário para Premium
        const clerk = await clerkClient()
        await clerk.users.updateUserMetadata(user.id, {
          publicMetadata: {
            ...user.publicMetadata,
            ...premiumMetadata
          },
          privateMetadata: {
            ...user.privateMetadata,
            ...premiumMetadata,
            stripeSessionId: session.id
          }
        })
        
        console.log('✅ Metadados do usuário atualizados para Premium!')
        console.log('📋 User ID:', user.id)
        console.log('📧 Email:', userEmail)
        console.log('💎 Plano: Premium')
        console.log('🎯 Metadata aplicada:', premiumMetadata)
        
        // Log adicional para auditoria
        console.log('🔍 AUDITORIA - Upgrade Premium:', {
          userId: user.id,
          email: userEmail,
          stripeCustomerId: session.customer,
          subscriptionId: session.subscription,
          amount: session.amount_total / 100,
          currency: session.currency,
          timestamp: new Date().toISOString(),
          sessionId: session.id
        })
        
        // Salvar subscription ID nos metadados (se ainda não foi salvo)
        if (session.subscription) {
          const currentMetadata = user.publicMetadata as any || {}
          if (!currentMetadata.stripeSubscriptionId) {
            const clerk = await clerkClient()
            await clerk.users.updateUserMetadata(user.id, {
              publicMetadata: {
                ...currentMetadata,
                stripeSubscriptionId: session.subscription,
                stripeCustomerId: session.customer
              },
              privateMetadata: {
                ...(user.privateMetadata as any || {}),
                stripeSubscriptionId: session.subscription,
                stripeCustomerId: session.customer
              }
            })
            console.log('✅ Subscription ID salva no checkout:', session.subscription)
          }
        }
        
        // Buscar informações da assinatura para calcular data de cobrança
        let billingDate = new Date()
        billingDate.setDate(billingDate.getDate() + 7) // 7 dias a partir de agora
        
        if (session.subscription) {
          try {
            const subscription = await stripe.subscriptions.retrieve(session.subscription as string)
            // Se está em trial, usar trial_end, senão usar current_period_end
            if (subscription.trial_end) {
              billingDate = new Date(subscription.trial_end * 1000)
            } else {
              billingDate = new Date((subscription as any).current_period_end * 1000)
            }
          } catch (error) {
            console.log('⚠️ Erro ao buscar subscription, usando data padrão (7 dias)')
          }
        }
        
        // Enviar email de confirmação SEMPRE (fallback caso subscription.created não seja chamado)
        const planName = session.metadata?.planName || 'Professional'
        const amount = session.amount_total ? session.amount_total / 100 : 0
        const currency = session.currency || 'usd'
        
        // Verificar subscription para obter informações de trial
        if (session.subscription) {
          try {
            const subscription = await stripe.subscriptions.retrieve(session.subscription as string)
            
            // Ajustar billingDate baseado no status
            if (subscription.status === 'trialing' && subscription.trial_end) {
              billingDate = new Date(subscription.trial_end * 1000)
            }
            
            // Enviar email de confirmação
            try {
              const emailResult = await sendSubscriptionConfirmationEmail({
                email: userEmail,
                planName,
                amount,
                currency,
                billingDate: billingDate.toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric'
                })
              })
              
              if (emailResult.success) {
                console.log('✅ Email de confirmação enviado no checkout para:', userEmail)
              } else {
                console.error('❌ Erro ao enviar email no checkout:', emailResult.error)
              }
            } catch (emailError) {
              console.error('❌ Erro crítico ao enviar email no checkout:', emailError)
            }
          } catch (error) {
            console.log('⚠️ Erro ao buscar subscription para email, enviando email básico')
            // Enviar email mesmo sem subscription details
            try {
              await sendSubscriptionConfirmationEmail({
                email: userEmail,
                planName,
                amount,
                currency,
                billingDate: billingDate.toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric'
                })
              })
            } catch (emailError) {
              console.error('❌ Erro ao enviar email básico:', emailError)
            }
          }
        } else {
          // Se não tem subscription ainda, enviar email básico
          try {
            await sendSubscriptionConfirmationEmail({
              email: userEmail,
              planName,
              amount,
              currency,
              billingDate: billingDate.toLocaleDateString('pt-BR', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
              })
            })
          } catch (emailError) {
            console.error('❌ Erro ao enviar email básico:', emailError)
          }
        }
        
      } else {
        console.log('⚠️ USUÁRIO NÃO ENCONTRADO no Clerk com email:', userEmail)
        console.log('🔍 Tentativas realizadas:')
        console.log('   - Busca por email:', userEmail)
        if (session.metadata?.userId) {
          console.log('   - Busca por userId:', session.metadata.userId)
        }
        
        // Criar log detalhado para debug
        console.log('🚨 DADOS PARA DEBUG:')
        console.log('   - Session ID:', session.id)
        console.log('   - Customer Email:', session.customer_email)
        console.log('   - Metadata:', session.metadata)
        console.log('   - Customer ID:', session.customer)
      }
    } else {
      console.log('❌ Email do cliente não encontrado na sessão')
    }
  } catch (error) {
    console.error('❌ Erro crítico ao processar checkout:', error)
    console.error('📊 Stack trace:', error instanceof Error ? error.stack : 'No stack trace')
  }
  
  console.log('✅ Status: Checkout processado')
}

// Handler para assinatura criada
async function handleSubscriptionCreated(event: any) {
  console.log('📅 === ASSINATURA CRIADA ===')
  const subscription = event.data.object
  
  console.log('🆔 Subscription ID:', subscription.id)
  console.log('👤 Customer ID:', subscription.customer)
  console.log('📊 Status:', subscription.status)
  console.log('⏰ Trial End:', subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : 'Sem trial')
  console.log('💰 Current Period Start:', new Date(subscription.current_period_start * 1000).toISOString())
  console.log('📅 Current Period End:', new Date(subscription.current_period_end * 1000).toISOString())
  console.log('🏷️ Plan ID:', subscription.items.data[0]?.price?.id)
  console.log('💵 Amount:', subscription.items.data[0]?.price?.unit_amount / 100, subscription.items.data[0]?.price?.currency?.toUpperCase())
  
  try {
    // Buscar customer para obter email
    const customer = await stripe.customers.retrieve(subscription.customer as string)
    const customerEmail = customer && !('deleted' in customer) && 'email' in customer ? customer.email : null
    
    if (customerEmail) {
      // Buscar usuário no Clerk
      const clerk = await clerkClient()
      const usersResponse = await clerk.users.getUserList({
        emailAddress: [customerEmail]
      })
      const users = usersResponse.data || []
      
      if (users.length > 0) {
        const user = users[0]
        const currentMetadata = user.publicMetadata as any || {}
        
        // Salvar subscription ID nos metadados
        await clerk.users.updateUserMetadata(user.id, {
          publicMetadata: {
            ...currentMetadata,
            plan: 'premium',
            subscription: 'premium',
            stripeCustomerId: subscription.customer,
            stripeSubscriptionId: subscription.id,
            planActivatedAt: new Date().toISOString(),
            paymentStatus: subscription.status === 'trialing' ? 'trial' : 'active',
            planName: subscription.items.data[0]?.price?.nickname || 'Professional',
            subscriptionStatus: subscription.status,
            trialEnd: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null
          },
          privateMetadata: {
            ...(user.privateMetadata as any || {}),
            stripeSubscriptionId: subscription.id,
            stripeCustomerId: subscription.customer,
            trialEnd: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null
          }
        })
        
        console.log('✅ Subscription ID salva nos metadados do usuário:', user.id)
        
        // SEMPRE enviar email de confirmação quando subscription for criada
        const planName = subscription.items.data[0]?.price?.nickname || 'Professional'
        const amount = subscription.items.data[0]?.price?.unit_amount / 100 || 0
        const currency = subscription.items.data[0]?.price?.currency || 'usd'
        
        // Se está em trial, usar trial_end, senão usar current_period_end
        let billingDate = '7 dias'
        if (subscription.status === 'trialing' && subscription.trial_end) {
          billingDate = new Date(subscription.trial_end * 1000).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
          })
        } else if (subscription.current_period_end) {
          billingDate = new Date(subscription.current_period_end * 1000).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
          })
        }
        
        // Enviar email de confirmação
        try {
          const emailResult = await sendSubscriptionConfirmationEmail({
            email: customerEmail,
            planName,
            amount,
            currency,
            billingDate
          })
          
          if (emailResult.success) {
            console.log('✅ Email de confirmação enviado com sucesso para:', customerEmail)
          } else {
            console.error('❌ Erro ao enviar email:', emailResult.error)
          }
        } catch (emailError) {
          console.error('❌ Erro crítico ao enviar email:', emailError)
        }
      } else {
        console.log('⚠️ Usuário não encontrado no Clerk com email:', customerEmail)
      }
    }
  } catch (error) {
    console.error('❌ Erro ao processar assinatura criada:', error)
  }
  
  console.log('✅ Status: Assinatura ativa registrada')
}

// Handler para assinatura atualizada
async function handleSubscriptionUpdated(event: any) {
  console.log('🔄 === ASSINATURA ATUALIZADA ===')
  const subscription = event.data.object
  
  console.log('🆔 Subscription ID:', subscription.id)
  console.log('👤 Customer ID:', subscription.customer)
  console.log('📊 Status:', subscription.status)
  console.log('📅 Updated At:', new Date().toISOString())
  console.log('🏷️ Plan ID:', subscription.items.data[0]?.price?.id)
  
  // TODO: Atualizar dados da assinatura no banco
  console.log('✅ Status: Assinatura atualizada')
}

// Handler para assinatura cancelada
async function handleSubscriptionDeleted(event: any) {
  console.log('❌ === ASSINATURA CANCELADA ===')
  const subscription = event.data.object
  
  console.log('🆔 Subscription ID:', subscription.id)
  console.log('👤 Customer ID:', subscription.customer)
  console.log('📊 Status:', subscription.status)
  console.log('📅 Canceled At:', new Date(subscription.canceled_at * 1000).toISOString())
  console.log('🔚 Period End:', new Date(subscription.current_period_end * 1000).toISOString())
  
  try {
    // Buscar customer para obter email
    const customer = await stripe.customers.retrieve(subscription.customer as string)
    const customerEmail = customer && !('deleted' in customer) && 'email' in customer ? customer.email : null
    
    if (customerEmail) {
      const planName = subscription.items.data[0]?.price?.nickname || 'Professional'
      const cancellationDate = new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
      const accessUntil = new Date(subscription.current_period_end * 1000).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
      
      // Enviar email de cancelamento
      await sendSubscriptionCancellationEmail({
        email: customerEmail,
        planName,
        cancellationDate,
        accessUntil
      })
    }
    
    // Buscar usuário no Clerk e REMOVER TODOS os campos premium IMEDIATAMENTE
    if (customerEmail) {
      try {
        const clerk = await clerkClient()
        const usersResponse = await clerk.users.getUserList({
          emailAddress: [customerEmail]
        })
        const users = usersResponse.data || []
        
        if (users.length > 0) {
          const user = users[0]
          const currentPublicMetadata = user.publicMetadata as any || {}
          const currentPrivateMetadata = user.privateMetadata as any || {}
          
          // REMOVER TODOS os campos que indicam acesso premium
          await clerk.users.updateUserMetadata(user.id, {
            publicMetadata: {
              ...currentPublicMetadata,
              // Remover todos os campos premium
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
              ...currentPrivateMetadata,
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
          console.log('✅ Acesso premium removido IMEDIATAMENTE do usuário:', user.id)
        }
      } catch (error) {
        console.error('⚠️ Erro ao atualizar usuário no Clerk:', error)
      }
    }
  } catch (error) {
    console.error('❌ Erro ao processar cancelamento:', error)
  }
  
  console.log('✅ Status: Acesso premium removido')
}

// Handler para pagamento bem-sucedido
async function handlePaymentSucceeded(event: any) {
  console.log('💚 === PAGAMENTO APROVADO ===')
  const invoice = event.data.object
  
  console.log('🧾 Invoice ID:', invoice.id)
  console.log('👤 Customer ID:', invoice.customer)
  console.log('💰 Amount Paid:', invoice.amount_paid / 100, invoice.currency.toUpperCase())
  console.log('📅 Period Start:', new Date(invoice.period_start * 1000).toISOString())
  console.log('📅 Period End:', new Date(invoice.period_end * 1000).toISOString())
  console.log('📋 Subscription ID:', invoice.subscription)
  console.log('💳 Payment Method:', invoice.payment_intent)
  
  try {
    // Buscar customer para obter email
    const customer = await stripe.customers.retrieve(invoice.customer as string)
    const customerEmail = customer && !('deleted' in customer) && 'email' in customer ? customer.email : null
    
    if (customerEmail && invoice.subscription) {
      // Buscar subscription para obter informações do plano
      const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string)
      const planName = subscription.items.data[0]?.price?.nickname || 'Professional'
      const amount = invoice.amount_paid / 100
      const currency = invoice.currency || 'usd'
      const nextBillingDate = new Date((subscription as any).current_period_end * 1000).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
      
      // Enviar email de confirmação de pagamento
      await sendPaymentSuccessEmail({
        email: customerEmail,
        planName,
        amount,
        currency,
        nextBillingDate
      })
    }
  } catch (error) {
    console.error('❌ Erro ao enviar email de pagamento:', error)
  }
  
  console.log('✅ Status: Pagamento registrado com sucesso')
}

// Handler para pagamento falhado
async function handlePaymentFailed(event: any) {
  console.log('💔 === PAGAMENTO FALHOU ===')
  const invoice = event.data.object
  
  console.log('🧾 Invoice ID:', invoice.id)
  console.log('👤 Customer ID:', invoice.customer)
  console.log('💰 Amount Due:', invoice.amount_due / 100, invoice.currency.toUpperCase())
  console.log('📋 Subscription ID:', invoice.subscription)
  console.log('❌ Failure Reason:', invoice.last_finalization_error?.message || 'Unknown')
  console.log('🔄 Next Payment Attempt:', invoice.next_payment_attempt ? new Date(invoice.next_payment_attempt * 1000).toISOString() : 'None')
  
  // TODO: Notificar usuário sobre falha no pagamento
  console.log('⚠️ Status: Falha no pagamento registrada')
}

// Handler para invoice.upcoming (7 dias antes da renovação)
async function handleInvoiceUpcoming(event: any) {
  console.log('⏰ === RENOVAÇÃO PRÓXIMA (7 DIAS) ===')
  const invoice = event.data.object
  
  console.log('🧾 Invoice ID:', invoice.id)
  console.log('👤 Customer ID:', invoice.customer)
  console.log('💰 Amount Due:', invoice.amount_due / 100, invoice.currency.toUpperCase())
  console.log('📅 Period Start:', new Date(invoice.period_start * 1000).toISOString())
  console.log('📅 Period End:', new Date(invoice.period_end * 1000).toISOString())
  console.log('📋 Subscription ID:', invoice.subscription)
  
  try {
    // Buscar customer para obter email
    const customer = await stripe.customers.retrieve(invoice.customer as string)
    const customerEmail = customer && !('deleted' in customer) && 'email' in customer ? customer.email : null
    
    if (customerEmail && invoice.subscription) {
      // Buscar subscription para obter informações do plano
      const subscription = await stripe.subscriptions.retrieve(invoice.subscription as string)
      const planName = subscription.items.data[0]?.price?.nickname || 'Professional'
      const amount = invoice.amount_due / 100
      const currency = invoice.currency || 'usd'
      const renewalDate = new Date(invoice.period_end * 1000).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
      
      // Enviar email de aviso de renovação
      await sendUpcomingRenewalEmail({
        email: customerEmail,
        planName,
        amount,
        currency,
        renewalDate
      })
      
      console.log('✅ Email de renovação enviado para:', customerEmail)
    }
  } catch (error) {
    console.error('❌ Erro ao processar aviso de renovação:', error)
  }
  
  console.log('✅ Status: Aviso de renovação processado')
}


