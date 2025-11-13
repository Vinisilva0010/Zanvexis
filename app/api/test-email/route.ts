import { NextRequest, NextResponse } from 'next/server'
import { sendSubscriptionConfirmationEmail } from '@/lib/email'

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get('email')
  
  if (!email) {
    return NextResponse.json({ 
      error: 'Email é obrigatório. Use: /api/test-email?email=zanvexistech@gmail.com' 
    }, { status: 400 })
  }

  try {
    const result = await sendSubscriptionConfirmationEmail({
      email,
      planName: 'Professional',
      amount: 10,
      currency: 'usd',
      billingDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      })
    })

    return NextResponse.json({
      success: result.success,
      message: result.success ? 'Email enviado com sucesso!' : 'Erro ao enviar email',
      error: result.error
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    }, { status: 500 })
  }
}

