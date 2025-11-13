import { Resend } from 'resend'

// Inicializar Resend
const resend = new Resend(process.env.RESEND_API_KEY)

// Email de confirmação de assinatura
export async function sendSubscriptionConfirmationEmail({
  email,
  planName,
  amount,
  currency,
  billingDate
}: {
  email: string
  planName: string
  amount: number
  currency: string
  billingDate: string
}) {
  if (!process.env.RESEND_API_KEY) {
    console.error('❌ RESEND_API_KEY não configurada')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Zanvexis <noreply@zanvexis.com>',
      to: email,
      subject: `✅ Assinatura ${planName} Confirmada - Zanvexis`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Assinatura Confirmada</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0a0a0a;">
          <div style="background: linear-gradient(135deg, #00f5ff 0%, #8b5cf6 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 28px;">🎉 Assinatura Confirmada!</h1>
          </div>
          
          <div style="background-color: #1a1a1a; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #00f5ff;">
            <p style="color: #fff; font-size: 16px;">Olá,</p>
            
            <p style="color: #ccc; font-size: 16px;">
              Sua assinatura do plano <strong style="color: #00f5ff;">${planName}</strong> foi confirmada com sucesso!
            </p>
            
            <div style="background-color: #0a0a0a; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #00f5ff;">
              <p style="color: #fff; margin: 5px 0;"><strong>Plano:</strong> <span style="color: #00f5ff;">${planName}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Valor:</strong> <span style="color: #00f5ff;">${currency.toUpperCase()} ${amount.toFixed(2)}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Próxima cobrança:</strong> <span style="color: #00f5ff;">${billingDate}</span></p>
            </div>
            
            <p style="color: #ccc; font-size: 16px;">
              🎉 Você ganhou <strong style="color: #00f5ff;">7 dias de teste grátis</strong>! Aproveite todos os recursos premium sem custo.
            </p>
            
            <div style="background-color: rgba(0, 245, 255, 0.1); border: 2px solid rgba(0, 245, 255, 0.3); padding: 15px; border-radius: 8px; margin: 20px 0;">
              <p style="color: #00f5ff; font-size: 16px; font-weight: bold; margin: 0 0 10px 0;">
                ⏰ Período de Teste
              </p>
              <p style="color: #ccc; font-size: 14px; margin: 0;">
                Seu período de teste termina em <strong style="color: #00f5ff;">${billingDate}</strong>. Após essa data, a cobrança será realizada automaticamente se você não cancelar.
              </p>
            </div>
            
            <p style="color: #ccc; font-size: 16px;">
              Você pode cancelar a qualquer momento antes do fim do período de teste sem nenhum custo.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://zanvexis.vercel.app'}/dashboard" 
                 style="background: linear-gradient(135deg, #00f5ff 0%, #8b5cf6 100%); color: #fff; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold; font-size: 16px;">
                Acessar Dashboard
              </a>
            </div>
            
            <p style="color: #888; font-size: 14px; margin-top: 30px; border-top: 1px solid #333; padding-top: 20px;">
              Se você tiver alguma dúvida, nossa equipe de suporte está pronta para ajudar.<br>
              Email: <a href="mailto:zanvexistech@gmail.com" style="color: #00f5ff;">zanvexistech@gmail.com</a>
            </p>
            
            <p style="color: #666; font-size: 12px; margin-top: 20px; text-align: center;">
              © ${new Date().getFullYear()} Zanvexis. Todos os direitos reservados.
            </p>
          </div>
        </body>
        </html>
      `
    })

    if (error) {
      console.error('❌ Erro ao enviar email de confirmação:', error)
      return { success: false, error }
    }

    console.log('✅ Email de confirmação enviado para:', email)
    return { success: true, data }
  } catch (error) {
    console.error('❌ Erro ao enviar email de confirmação:', error)
    return { success: false, error }
  }
}

// Email de aviso de vencimento (7 dias antes)
export async function sendUpcomingRenewalEmail({
  email,
  planName,
  amount,
  currency,
  renewalDate
}: {
  email: string
  planName: string
  amount: number
  currency: string
  renewalDate: string
}) {
  if (!process.env.RESEND_API_KEY) {
    console.error('❌ RESEND_API_KEY não configurada')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Zanvexis <noreply@zanvexis.com>',
      to: email,
      subject: `⏰ Renovação da Assinatura em 7 dias - Zanvexis`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Renovação Próxima</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0a0a0a;">
          <div style="background: linear-gradient(135deg, #ffff00 0%, #ff9800 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #000; margin: 0; font-size: 28px;">⏰ Renovação em 7 dias</h1>
          </div>
          
          <div style="background-color: #1a1a1a; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ffff00;">
            <p style="color: #fff; font-size: 16px;">Olá,</p>
            
            <p style="color: #ccc; font-size: 16px;">
              Este é um lembrete de que sua assinatura do plano <strong style="color: #ffff00;">${planName}</strong> será renovada automaticamente em <strong style="color: #ffff00;">7 dias</strong>.
            </p>
            
            <div style="background-color: #0a0a0a; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ffff00;">
              <p style="color: #fff; margin: 5px 0;"><strong>Plano:</strong> <span style="color: #ffff00;">${planName}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Valor da renovação:</strong> <span style="color: #ffff00;">${currency.toUpperCase()} ${amount.toFixed(2)}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Data de renovação:</strong> <span style="color: #ffff00;">${renewalDate}</span></p>
            </div>
            
            <p style="color: #ccc; font-size: 16px;">
              Não é necessário fazer nada. A renovação acontecerá automaticamente usando o método de pagamento cadastrado.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://zanvexis.vercel.app'}/dashboard" 
                 style="background: linear-gradient(135deg, #ffff00 0%, #ff9800 100%); color: #000; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold; font-size: 16px; margin-right: 10px;">
                Ver Detalhes
              </a>
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://zanvexis.vercel.app'}/cancelar-assinatura" 
                 style="background: transparent; color: #ffff00; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold; font-size: 16px; border: 2px solid #ffff00;">
                Cancelar Assinatura
              </a>
            </div>
            
            <p style="color: #888; font-size: 14px; margin-top: 30px; border-top: 1px solid #333; padding-top: 20px;">
              Se você não deseja renovar, pode cancelar a assinatura a qualquer momento.<br>
              Email de suporte: <a href="mailto:zanvexistech@gmail.com" style="color: #ffff00;">zanvexistech@gmail.com</a>
            </p>
            
            <p style="color: #666; font-size: 12px; margin-top: 20px; text-align: center;">
              © ${new Date().getFullYear()} Zanvexis. Todos os direitos reservados.
            </p>
          </div>
        </body>
        </html>
      `
    })

    if (error) {
      console.error('❌ Erro ao enviar email de renovação:', error)
      return { success: false, error }
    }

    console.log('✅ Email de renovação enviado para:', email)
    return { success: true, data }
  } catch (error) {
    console.error('❌ Erro ao enviar email de renovação:', error)
    return { success: false, error }
  }
}

// Email de cancelamento de assinatura
export async function sendSubscriptionCancellationEmail({
  email,
  planName,
  cancellationDate,
  accessUntil
}: {
  email: string
  planName: string
  cancellationDate: string
  accessUntil: string
}) {
  if (!process.env.RESEND_API_KEY) {
    console.error('❌ RESEND_API_KEY não configurada')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Zanvexis <noreply@zanvexis.com>',
      to: email,
      subject: `Assinatura Cancelada - Zanvexis`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Assinatura Cancelada</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0a0a0a;">
          <div style="background: linear-gradient(135deg, #ff0080 0%, #8b5cf6 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 28px;">Assinatura Cancelada</h1>
          </div>
          
          <div style="background-color: #1a1a1a; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ff0080;">
            <p style="color: #fff; font-size: 16px;">Olá,</p>
            
            <p style="color: #ccc; font-size: 16px;">
              Confirmamos o cancelamento da sua assinatura do plano <strong style="color: #ff0080;">${planName}</strong>.
            </p>
            
            <div style="background-color: #0a0a0a; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ff0080;">
              <p style="color: #fff; margin: 5px 0;"><strong>Plano cancelado:</strong> <span style="color: #ff0080;">${planName}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Data do cancelamento:</strong> <span style="color: #ff0080;">${cancellationDate}</span></p>
            </div>
            
            <div style="background-color: rgba(255, 0, 128, 0.1); border: 2px solid rgba(255, 0, 128, 0.5); padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="color: #ff0080; font-size: 18px; font-weight: bold; margin: 0 0 10px 0;">
                ⚠️ Acesso Premium Removido
              </p>
              <p style="color: #ccc; font-size: 16px; margin: 0;">
                Seu acesso aos recursos premium foi removido imediatamente. Sua conta foi convertida para o plano gratuito.
              </p>
            </div>
            
            <p style="color: #ccc; font-size: 16px;">
              Sentiremos sua falta! Se mudar de ideia, você pode reativar sua assinatura a qualquer momento e terá acesso imediato novamente.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://zanvexis.vercel.app'}/planos" 
                 style="background: linear-gradient(135deg, #00f5ff 0%, #8b5cf6 100%); color: #fff; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold; font-size: 16px;">
                Reativar Assinatura
              </a>
            </div>
            
            <p style="color: #888; font-size: 14px; margin-top: 30px; border-top: 1px solid #333; padding-top: 20px;">
              Se você tiver alguma dúvida ou feedback, nossa equipe está sempre disponível.<br>
              Email: <a href="mailto:zanvexistech@gmail.com" style="color: #ff0080;">zanvexistech@gmail.com</a>
            </p>
            
            <p style="color: #666; font-size: 12px; margin-top: 20px; text-align: center;">
              © ${new Date().getFullYear()} Zanvexis. Todos os direitos reservados.
            </p>
          </div>
        </body>
        </html>
      `
    })

    if (error) {
      console.error('❌ Erro ao enviar email de cancelamento:', error)
      return { success: false, error }
    }

    console.log('✅ Email de cancelamento enviado para:', email)
    return { success: true, data }
  } catch (error) {
    console.error('❌ Erro ao enviar email de cancelamento:', error)
    return { success: false, error }
  }
}

// Email de pagamento bem-sucedido (renovação)
export async function sendPaymentSuccessEmail({
  email,
  planName,
  amount,
  currency,
  nextBillingDate
}: {
  email: string
  planName: string
  amount: number
  currency: string
  nextBillingDate: string
}) {
  if (!process.env.RESEND_API_KEY) {
    console.error('❌ RESEND_API_KEY não configurada')
    return { success: false, error: 'Email service not configured' }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Zanvexis <noreply@zanvexis.com>',
      to: email,
      subject: `💳 Pagamento Processado - Zanvexis`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Pagamento Processado</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0a0a0a;">
          <div style="background: linear-gradient(135deg, #00ff88 0%, #00f5ff 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 28px;">💳 Pagamento Processado</h1>
          </div>
          
          <div style="background-color: #1a1a1a; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #00ff88;">
            <p style="color: #fff; font-size: 16px;">Olá,</p>
            
            <p style="color: #ccc; font-size: 16px;">
              Seu pagamento foi processado com sucesso para o plano <strong style="color: #00ff88;">${planName}</strong>.
            </p>
            
            <div style="background-color: #0a0a0a; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #00ff88;">
              <p style="color: #fff; margin: 5px 0;"><strong>Plano:</strong> <span style="color: #00ff88;">${planName}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Valor pago:</strong> <span style="color: #00ff88;">${currency.toUpperCase()} ${amount.toFixed(2)}</span></p>
              <p style="color: #fff; margin: 5px 0;"><strong>Próxima cobrança:</strong> <span style="color: #00ff88;">${nextBillingDate}</span></p>
            </div>
            
            <p style="color: #ccc; font-size: 16px;">
              Obrigado por continuar conosco! Seu acesso aos recursos premium foi renovado.
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://zanvexis.vercel.app'}/dashboard" 
                 style="background: linear-gradient(135deg, #00ff88 0%, #00f5ff 100%); color: #fff; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold; font-size: 16px;">
                Acessar Dashboard
              </a>
            </div>
            
            <p style="color: #888; font-size: 14px; margin-top: 30px; border-top: 1px solid #333; padding-top: 20px;">
              Se você tiver alguma dúvida sobre sua fatura, entre em contato conosco.<br>
              Email: <a href="mailto:zanvexistech@gmail.com" style="color: #00ff88;">zanvexistech@gmail.com</a>
            </p>
            
            <p style="color: #666; font-size: 12px; margin-top: 20px; text-align: center;">
              © ${new Date().getFullYear()} Zanvexis. Todos os direitos reservados.
            </p>
          </div>
        </body>
        </html>
      `
    })

    if (error) {
      console.error('❌ Erro ao enviar email de pagamento:', error)
      return { success: false, error }
    }

    console.log('✅ Email de pagamento enviado para:', email)
    return { success: true, data }
  } catch (error) {
    console.error('❌ Erro ao enviar email de pagamento:', error)
    return { success: false, error }
  }
}

