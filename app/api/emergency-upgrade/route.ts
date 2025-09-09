/**
 * Endpoint de emergência para usuarios que fizeram pagamento
 * mas não conseguem fazer login no sistema normal
 * POST /api/emergency-upgrade
 */

import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  console.log('🚨 EMERGENCY UPGRADE - Bypass de autenticação para usuários premium');
  
  try {
    const body = await req.json();
    const { email, action, source } = body;

    console.log('📧 Emergency upgrade solicitado para:', email);
    console.log('🎯 Action:', action);
    console.log('📍 Source:', source);

    // Lista de emails autorizados (que sabemos que fizeram pagamento)
    const authorizedEmails = [
      'vns.pontual77@gmail.com', // Email que fez pagamento confirmado
      // Adicione outros conforme necessário
    ];

    // Verificar se o email está autorizado
    if (!email || !authorizedEmails.includes(email.toLowerCase())) {
      console.log('❌ Email não autorizado para emergency upgrade:', email);
      return NextResponse.json({ 
        success: false,
        error: 'Email não autorizado',
        message: 'Este email não está na lista de usuários premium confirmados.',
        authorizedEmails: authorizedEmails.map(e => e.replace(/(.{2}).*@/, '$1***@'))
      }, { status: 403 });
    }

    // Simular geração de token de emergência
    const emergencyToken = `emergency_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Log do acesso de emergência
    console.log('✅ Emergency access granted:', {
      email,
      emergencyToken: emergencyToken.substring(0, 20) + '...',
      timestamp: new Date().toISOString(),
      userAgent: req.headers.get('user-agent'),
      ip: req.headers.get('x-forwarded-for') || 'unknown'
    });

    // Resposta de sucesso
    return NextResponse.json({
      success: true,
      message: 'Acesso de emergência concedido com sucesso!',
      emergency: {
        email,
        token: emergencyToken,
        grantedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 horas
        plan: 'premium'
      },
      automationAccess: {
        organizadorFinanceiro: `https://organizar-financas.vercel.app/?token=${emergencyToken}&source=zanvexis&premium=true&emergency=true&user=${encodeURIComponent(email)}`,
        testUrl: `/automacoes-pro?emergency=true&token=${emergencyToken}`
      },
      instructions: [
        '✅ Acesso Premium garantido por 24 horas',
        '✅ Use os links gerados para acessar automações',
        '✅ Token de emergência criado com sucesso',
        '⚠️ Este é um acesso temporário até corrigirmos o sistema normal'
      ]
    }, { status: 200 });

  } catch (error) {
    console.error('❌ Erro no emergency upgrade:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}

// GET para verificar status de emergência
export async function GET(req: NextRequest) {
  console.log('🔍 Emergency status check');
  
  const url = new URL(req.url);
  const email = url.searchParams.get('email');

  if (!email) {
    return NextResponse.json({ 
      error: 'Email parameter required' 
    }, { status: 400 });
  }

  const authorizedEmails = [
    'vns.pontual77@gmail.com'
  ];

  return NextResponse.json({
    email,
    isAuthorized: authorizedEmails.includes(email.toLowerCase()),
    emergencyAccess: true,
    systemStatus: {
      clerkAuth: 'issues',
      stripePayment: 'working',
      emergencyBypass: 'available'
    },
    message: authorizedEmails.includes(email.toLowerCase()) 
      ? 'Email autorizado para emergency access'
      : 'Email não autorizado'
  });
}
