/**
 * API para monitorar falhas na ativação Premium
 * Alerta quando clientes não conseguem acesso após pagamento
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClerkClient } from '@clerk/backend';

export async function GET() {
  console.log('📊 === MONITOR DE FALHAS PREMIUM ===');
  
  try {
    const clerk = createClerkClient({
      secretKey: process.env.CLERK_SECRET_KEY,
    });

    // Buscar todos os usuários
    const allUsers = await clerk.users.getUserList({
      limit: 100
    });

    console.log(`👥 Total de usuários: ${allUsers.data.length}`);

    // Analisar usuários
    const analysis = {
      total: allUsers.data.length,
      premium: 0,
      nonPremium: 0,
      potentialIssues: [] as any[],
      recentSignups: 0,
      premiumWithoutStripe: 0
    };

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    allUsers.data.forEach(user => {
      const email = user.emailAddresses?.[0]?.emailAddress;
      const createdAt = new Date(user.createdAt);
      const isRecent = createdAt > oneDayAgo;
      
      if (isRecent) analysis.recentSignups++;

      // Verificar se é premium
      const isPremium = user.publicMetadata?.plan === 'premium' ||
                       user.privateMetadata?.plan === 'premium' ||
                       user.publicMetadata?.paymentStatus === 'completed';

      if (isPremium) {
        analysis.premium++;
        
        // Verificar se tem dados do Stripe
        const hasStripeData = user.publicMetadata?.stripeCustomerId ||
                             user.privateMetadata?.stripeCustomerId;
        
        if (!hasStripeData) {
          analysis.premiumWithoutStripe++;
        }
      } else {
        analysis.nonPremium++;
        
        // Usuários que se cadastraram recentemente mas não são premium podem ser problema
        if (isRecent) {
          analysis.potentialIssues.push({
            userId: user.id,
            email,
            createdAt: user.createdAt,
            issue: 'recent_signup_not_premium',
            publicMetadata: user.publicMetadata,
            privateMetadata: user.privateMetadata
          });
        }
      }
    });

    console.log('📊 Análise completa:', analysis);

    // Determinar nível de alerta
    let alertLevel = 'normal';
    let alertMessage = 'Sistema funcionando normalmente';

    if (analysis.potentialIssues.length > 0) {
      alertLevel = 'warning';
      alertMessage = `${analysis.potentialIssues.length} usuários recentes sem Premium detectados`;
    }

    if (analysis.potentialIssues.length > 2) {
      alertLevel = 'critical';
      alertMessage = `CRÍTICO: ${analysis.potentialIssues.length} possíveis falhas de ativação Premium`;
    }

    return NextResponse.json({
      status: 'success',
      timestamp: new Date().toISOString(),
      alertLevel,
      alertMessage,
      analysis,
      recommendations: analysis.potentialIssues.length > 0 ? [
        'Verificar logs do webhook do Stripe',
        'Usar /api/admin/quick-fix para corrigir usuários afetados',
        'Verificar configuração do Stripe'
      ] : [
        'Sistema funcionando corretamente'
      ]
    });

  } catch (error) {
    console.error('❌ Erro no monitor:', error);
    
    return NextResponse.json({
      status: 'error',
      error: 'Erro no monitoramento',
      details: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
      alertLevel: 'critical',
      alertMessage: 'Erro no sistema de monitoramento'
    }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  console.log('🔧 === CORREÇÃO AUTOMÁTICA DE FALHAS ===');
  
  try {
    // Primeiro, obter análise
    const monitorResponse = await fetch(new URL('/api/monitor-premium-failures', req.url).toString());
    const monitorData = await monitorResponse.json();

    if (!monitorData.analysis?.potentialIssues?.length) {
      return NextResponse.json({
        message: 'Nenhuma falha detectada para correção',
        fixedUsers: 0
      });
    }

    const clerk = createClerkClient({
      secretKey: process.env.CLERK_SECRET_KEY,
    });

    const fixedUsers = [];
    const errors = [];

    // Tentar corrigir cada usuário problemático
    for (const issue of monitorData.analysis.potentialIssues) {
      try {
        console.log(`🔧 Tentando corrigir usuário: ${issue.email}`);

        const premiumMetadata = {
          plan: 'premium',
          subscription: 'premium',
          paymentStatus: 'completed',
          planActivatedAt: new Date().toISOString(),
          upgradeMethod: 'auto-fix-monitor',
          autoFixReason: issue.issue,
          stripeCustomerId: `autofix_${Date.now()}`,
          planName: 'Premium Auto-Fix'
        };

        await clerk.users.updateUser(issue.userId, {
          publicMetadata: {
            ...issue.publicMetadata,
            ...premiumMetadata
          },
          privateMetadata: {
            ...issue.privateMetadata,
            ...premiumMetadata
          }
        });

        fixedUsers.push({
          userId: issue.userId,
          email: issue.email,
          fixedAt: new Date().toISOString()
        });

        console.log(`✅ Usuário corrigido: ${issue.email}`);

      } catch (error) {
        console.error(`❌ Erro ao corrigir ${issue.email}:`, error);
        errors.push({
          userId: issue.userId,
          email: issue.email,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    return NextResponse.json({
      message: 'Correção automática concluída',
      fixedUsers: fixedUsers.length,
      errorCount: errors.length,
      details: {
        fixed: fixedUsers,
        errors
      },
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Erro na correção automática:', error);
    
    return NextResponse.json({
      error: 'Erro na correção automática',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
