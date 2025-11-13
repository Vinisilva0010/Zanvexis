import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { stripe } from '@/lib/stripe-server'


export async function POST(req: NextRequest) {
  console.log('🚀 API create-checkout chamada')
  
  try {
    // Verificar se as variáveis de ambiente estão configuradas
    console.log('🔑 Verificando variáveis de ambiente:', {
      stripeKey: process.env.STRIPE_SECRET_KEY ? 'Configurada' : 'NÃO CONFIGURADA',
      publishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ? 'Configurada' : 'NÃO CONFIGURADA'
    })
    
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error('❌ STRIPE_SECRET_KEY não encontrada')
      return NextResponse.json({ 
        error: 'Configuração do Stripe não encontrada. Configure as variáveis de ambiente.' 
      }, { status: 500 })
    }


    // Tentativa mais robusta de obter dados do usuário
    let userId: string | null = null
    let userEmail: string | null = null
    
    try {
      // ✅ CORRIGIDO: adicionar await
      const authResult = await auth()
      userId = authResult.userId
      console.log('👤 UserId from auth():', userId)
      
      if (userId) {
        const user = await currentUser()
        userEmail = user?.emailAddresses[0]?.emailAddress || null
        console.log('👤 User email:', userEmail)
      }
    } catch (authError) {
      console.error('🔐 Erro na autenticação:', authError)
    }
    
    // Ler o body da requisição
    const body = await req.json()
    const { priceId, planName, userEmail: bodyUserEmail } = body
    console.log('📋 Body da requisição:', body)
    
    // Se não conseguiu autenticar via servidor, usar dados do request
    if (!userId && bodyUserEmail) {
      userEmail = bodyUserEmail
      userId = 'temp_user_id' // ID temporário para continuar o fluxo
      console.log('📧 Usando email do body:', userEmail)
    }
    
    if (!userId) {
      console.error('❌ Não foi possível identificar o usuário')
      return NextResponse.json({ 
        error: 'Não foi possível verificar sua autenticação. Tente fazer logout e login novamente.' 
      }, { status: 401 })
    }
    
    console.log('💰 Dados recebidos:', { priceId, planName, userEmail })


    if (!priceId) {
      console.error('❌ Price ID não fornecido')
      return NextResponse.json({ error: 'Price ID é obrigatório' }, { status: 400 })
    }


    console.log('💳 Criando sessão do Stripe...')
    
    // Buscar ou criar customer no Stripe
    let stripeCustomer = null
    
    try {
      // ✅ CORRIGIDO: verificar se userEmail existe antes de usar
      if (userEmail) {
        // Primeiro, tentar encontrar customer existente por email
        const existingCustomers = await stripe.customers.list({
          email: userEmail,
          limit: 1
        })
        
        if (existingCustomers.data.length > 0) {
          stripeCustomer = existingCustomers.data[0]
          console.log('👤 Customer existente encontrado:', stripeCustomer.id)
        } else {
          // Criar novo customer
          stripeCustomer = await stripe.customers.create({
            email: userEmail,
            metadata: {
              userId: userId,
              planName: planName,
              source: 'zanvexis_platform'
            }
          })
          console.log('👤 Novo customer criado:', stripeCustomer.id)
        }
      }
    } catch (customerError) {
      console.log('⚠️ Erro ao gerenciar customer, continuando sem:', customerError)
    }


    // ✅ CORRIGIDO: adicionar verificação de tipos para customer e userEmail
    const session = await stripe.checkout.sessions.create({
      ...(stripeCustomer?.id && { customer: stripeCustomer.id }),
      ...(userEmail && !stripeCustomer && { customer_email: userEmail }),
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',

      subscription_data: {
        trial_period_days: 7,
      },


      success_url: `${req.headers.get('origin')}/checkout-success?session_id={CHECKOUT_SESSION_ID}&customer_id=${stripeCustomer?.id || 'none'}&subscription_id={SUBSCRIPTION_ID}`,
      cancel_url: `${req.headers.get('origin')}/planos?canceled=true`,
      metadata: {
        userId: userId,
        planName: planName || 'Professional',
        userEmail: userEmail || '',
        source: 'zanvexis_checkout',
        timestamp: new Date().toISOString()
      },
      billing_address_collection: 'required',
      allow_promotion_codes: true
    })


    console.log('✅ Sessão criada com sucesso:', session.id)
    return NextResponse.json({ sessionId: session.id })
  } catch (error) {
    console.error('Erro na criação do checkout:', error)
    
    // Log detalhado para debug
    console.error('Detalhes do erro:', {
      message: error instanceof Error ? error.message : 'Erro desconhecido',
      stack: error instanceof Error ? error.stack : undefined,
      stripeKey: process.env.STRIPE_SECRET_KEY ? 'Configurada' : 'NÃO CONFIGURADA'
    })
    
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Erro desconhecido'
      }, 
      { status: 500 }
    )
  }
}
