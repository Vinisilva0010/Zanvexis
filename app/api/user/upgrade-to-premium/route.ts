/**
 * Endpoint para forçar upgrade de usuário para Premium
 * Útil para casos onde o webhook não atualizou corretamente
 * POST /api/user/upgrade-to-premium
 */

import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser, clerkClient } from '@clerk/nextjs/server';

export async function POST(req: NextRequest) {
  console.log('🔄 POST /api/user/upgrade-to-premium - Forçando upgrade para Premium');
  
  try {
    // Verificar autenticação
    const { userId } = auth();
    if (!userId) {
      console.log('❌ Usuário não autenticado');
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    // Obter dados do usuário
    const user = await currentUser();
    if (!user) {
      console.log('❌ Dados do usuário não encontrados');
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }

    const userEmail = user.emailAddresses[0]?.emailAddress;
    console.log('📧 Atualizando usuário:', userEmail);

    // Lista de emails que sabemos que fizeram pagamento
    const authorizedEmails = [
      'vns.pontual77@gmail.com', // Email que acabou de fazer pagamento
      // Adicione outros conforme necessário
    ];

    // Verificar se o email está autorizado (temporário)
    if (!userEmail || !authorizedEmails.includes(userEmail.toLowerCase())) {
      console.log('⚠️ Email não autorizado para upgrade manual:', userEmail);
      return NextResponse.json({ 
        error: 'Upgrade não autorizado',
        message: 'Este endpoint é temporário para usuários específicos que fizeram pagamento.',
        userEmail
      }, { status: 403 });
    }

    // Atualizar metadados do usuário para Premium
    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: {
        ...user.publicMetadata,
        plan: 'premium',
        subscription: 'premium',
        manualUpgrade: true,
        upgradedAt: new Date().toISOString(),
        upgradedBy: 'manual_endpoint',
        userEmail
      },
      privateMetadata: {
        ...user.privateMetadata,
        plan: 'premium',
        subscription: 'premium',
        manualUpgrade: true
      }
    });

    console.log('✅ Usuário atualizado para Premium com sucesso!');
    
    return NextResponse.json({
      success: true,
      message: 'Usuário atualizado para Premium com sucesso!',
      user: {
        id: userId,
        email: userEmail,
        plan: 'premium',
        upgradedAt: new Date().toISOString()
      },
      nextSteps: [
        '1. Faça logout e login novamente para atualizar a sessão',
        '2. Ou aguarde alguns segundos para o Clerk atualizar automaticamente',
        '3. Teste o acesso às automações premium'
      ]
    }, { status: 200 });

  } catch (error) {
    console.error('❌ Erro ao fazer upgrade para Premium:', error);
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
}

// GET para verificar status atual
export async function GET(req: NextRequest) {
  console.log('🔍 GET /api/user/upgrade-to-premium - Verificando status');
  
  try {
    const { userId } = auth();
    if (!userId) {
      return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
    }

    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
    }

    const userEmail = user.emailAddresses[0]?.emailAddress;
    
    return NextResponse.json({
      user: {
        id: userId,
        email: userEmail,
        publicMetadata: user.publicMetadata,
        privateMetadata: user.privateMetadata
      },
      canUpgrade: userEmail === 'vns.pontual77@gmail.com',
      currentPlan: user.publicMetadata?.plan || 'free'
    });

  } catch (error) {
    console.error('❌ Erro ao verificar status:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' }, 
      { status: 500 }
    );
  }
}
