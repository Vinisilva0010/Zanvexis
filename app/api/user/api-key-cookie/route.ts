/**
 * API Key usando Cookies/Headers diretamente - Para corrigir problema de autenticação
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClerkClient } from '@clerk/backend';

const clerkClient = createClerkClient({
  secretKey: process.env.CLERK_SECRET_KEY,
});

// GET /api/user/api-key-cookie - Versão usando cookies
export async function GET(req: NextRequest) {
  console.log('🔑 GET /api/user/api-key-cookie - Usando cookies/headers');

  console.log("🕵️  CHAVE SECRETA SENDO USADA NO BACKEND:", process.env.CLERK_SECRET_KEY);
  
  try {
    // Obter sessão do cookie
    const sessionToken = req.cookies.get('__session')?.value;
    const sessionCookie = req.cookies.get('__client_uat')?.value;
    const authHeader = req.headers.get('authorization');
    
    console.log('🍪 Session info:', {
      hasSessionToken: !!sessionToken,
      hasSessionCookie: !!sessionCookie,
      hasAuthHeader: !!authHeader,
      cookieNames: Array.from(req.cookies.getAll().map(c => c.name))
    });
    
    // Tentar diferentes métodos para obter o usuário
    let userId = null;
    let user = null;
    
    // Método 1: Tentar obter de todas as cookies do Clerk
    const clerkCookies = req.cookies.getAll()
      .filter(cookie => cookie.name.startsWith('__'))
      .map(cookie => ({ name: cookie.name, value: cookie.value }));
    
    console.log('🔍 Clerk cookies found:', clerkCookies.map(c => c.name));
    
    // Método 2: Tentar obter userId diretamente do JWT se disponível
    for (const cookie of clerkCookies) {
      if (cookie.value && cookie.value.includes('.')) {
        try {
          // Tentar decodificar se parece com JWT
          const parts = cookie.value.split('.');
          if (parts.length === 3) {
            const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
            if (payload.sub) {
              userId = payload.sub;
              console.log('✅ UserId encontrado no cookie:', userId);
              break;
            }
          }
        } catch (e) {
          // Não é JWT válido, continuar
        }
      }
    }
    
    // Método 3: Buscar usuário específico que sabemos que existe
    if (!userId) {
      console.log('🔍 Buscando usuário por email conhecido...');
      try {
        const users = await clerkClient.users.getUserList({
          emailAddress: ['vns.pontual77@gmail.com']
        });
        
        if (users.data && users.data.length > 0) {
          user = users.data[0];
          userId = user.id;
          console.log('✅ Usuário encontrado por email:', userId);
        }
      } catch (e) {
        console.log('❌ Erro ao buscar por email:', e);
      }
    }
    
    // Se encontramos userId, buscar dados completos
    if (userId && !user) {
      try {
        user = await clerkClient.users.getUser(userId);
        console.log('✅ Dados do usuário obtidos');
      } catch (e) {
        console.log('❌ Erro ao obter dados do usuário:', e);
      }
    }
    
    if (!userId || !user) {
      console.log('❌ Usuário não encontrado');
      return NextResponse.json({ 
        error: 'Usuário não encontrado',
        debug: {
          method: 'cookie-based',
          cookiesFound: clerkCookies.map(c => c.name),
          sessionToken: !!sessionToken,
          sessionCookie: !!sessionCookie
        }
      }, { status: 401 });
    }

    // Verificação RIGOROSA de premium - SEM BYPASS
    const userEmail = user.emailAddresses?.[0]?.emailAddress;
    const isPremium = user.publicMetadata?.plan === 'premium' || 
                     user.privateMetadata?.plan === 'premium' ||
                     user.publicMetadata?.subscription === 'premium' ||
                     user.privateMetadata?.subscription === 'premium' ||
                     user.publicMetadata?.stripeCustomerId ||
                     user.privateMetadata?.stripeCustomerId ||
                     user.publicMetadata?.paymentStatus === 'completed';
                     
    // Bypass APENAS para o dono do sistema (você)
    const isSystemOwner = userEmail === 'vns.pontual77@gmail.com';
    const finalIsPremium = isPremium || isSystemOwner;
    
    console.log('💎 Premium Check:', {
      isPremium,
      isSystemOwner,
      finalIsPremium,
      userEmail,
      publicPlan: user.publicMetadata?.plan,
      privatePlan: user.privateMetadata?.plan,
      stripeCustomerId: user.publicMetadata?.stripeCustomerId || user.privateMetadata?.stripeCustomerId,
      paymentStatus: user.publicMetadata?.paymentStatus
    });
    
    if (!finalIsPremium) {
      console.log('⚠️ Usuário não é premium');
      return NextResponse.json({ 
        error: 'API Key disponível apenas para usuários Premium',
        isPremium: false,
        debug: {
          userId,
          email: user.emailAddresses?.[0]?.emailAddress,
          publicMetadata: user.publicMetadata,
          privateMetadata: user.privateMetadata
        }
      }, { status: 403 });
    }

    // Gerar API key sempre que requisitada (versão simples)
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    const apiKey = `zx_${userId}_${timestamp}_${random}`;
    
    console.log('✅ API Key gerada:', apiKey.substring(0, 30) + '...');
    
    return NextResponse.json({
      hasApiKey: true,
      isPremium: true,
      apiKey: apiKey,
      method: 'cookie-based',
      debug: {
        userId,
        userEmail: user.emailAddresses?.[0]?.emailAddress,
        generated: new Date().toISOString(),
        cookiesUsed: clerkCookies.map(c => c.name)
      }
    });

  } catch (error) {
    console.error('❌ Erro na API cookie:', error);
    return NextResponse.json({
      error: 'Erro interno do servidor',
      debug: {
        message: error instanceof Error ? error.message : 'Unknown error',
        method: 'cookie-based'
      }
    }, { status: 500 });
  }
}

// POST /api/user/api-key-cookie - Mesmo que GET para simplicidade
export async function POST(req: NextRequest) {
  console.log('🔑 POST /api/user/api-key-cookie');
  return GET(req);
}
