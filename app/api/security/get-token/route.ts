import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
// Importação correta para App Router
import { auth, currentUser } from '@clerk/nextjs/server';

export async function POST(req: Request) {
  try {
    // --- CORREÇÃO AQUI: Adicionado 'await' antes de auth() ---
    // O erro acontecia porque auth() retorna uma Promessa agora
    const { userId } = await auth(); 
    const user = await currentUser(); // Esse já tinha await, está correto

    // 1. Validação Inicial
    if (!userId || !user) {
      return NextResponse.json({ error: 'Não autorizado - Faça Login' }, { status: 401 });
    }

    // 2. MODO DEUS (Bypass para o dono)
    const emailDoDono = 'vns.pontual77@gmail.com'; 
    const userEmail = user.emailAddresses[0]?.emailAddress;
    
    // Verifica se é você
    const isDono = userEmail === emailDoDono;

    // 3. Pega o ID do App que você quer abrir
    const body = await req.json();
    const { appId } = body;

    // 4. Verificação de Segurança da API Key
    const secret = process.env.JWT_SECRET_KEY;

    if (!secret) {
      console.error('ERRO CRÍTICO: JWT_SECRET_KEY não configurada no .env');
      // Se for em produção e faltar a chave, retornamos erro
      return NextResponse.json({ error: 'Erro de configuração no servidor' }, { status: 500 });
    }
    
    // 5. Gera o Token (Passaporte)
    const token = jwt.sign(
      { 
        user: userId,      
        email: userEmail,
        app: appId,        
        // Se for você (Dono), o plano vai como 'admin', senão 'premium'
        plan: isDono ? 'admin' : 'premium', 
        origem: 'zanvexis' 
      }, 
      secret, 
      { expiresIn: '60s' } // Expira em 1 minuto para segurança total
    );

    console.log(`Token gerado com sucesso para: ${userEmail} (Admin: ${isDono})`);

    return NextResponse.json({ token });

  } catch (error) {
    console.error('Erro ao gerar token:', error);
    return NextResponse.json({ error: 'Erro interno ao gerar chave de acesso' }, { status: 500 });
  }
}