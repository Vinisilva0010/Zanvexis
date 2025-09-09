/**
 * API de correção rápida usando método alternativo
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClerkClient } from '@clerk/backend';

export async function POST(req: NextRequest) {
  console.log('🚀 === CORREÇÃO RÁPIDA ===');
  
  try {
    const { userEmail } = await req.json();
    
    if (!userEmail) {
      return NextResponse.json({ 
        error: 'Email obrigatório'
      }, { status: 400 });
    }
    
    console.log('👤 Corrigindo:', userEmail);
    
    // Usar createClerkClient em vez de clerkClient direto
    const clerk = createClerkClient({
      secretKey: process.env.CLERK_SECRET_KEY,
    });
    
    if (!clerk) {
      return NextResponse.json({ 
        error: 'Erro na configuração do Clerk'
      }, { status: 500 });
    }
    
    // Buscar usuário
    const users = await clerk.users.getUserList({
      emailAddress: [userEmail]
    });
    
    if (users.data.length === 0) {
      return NextResponse.json({ 
        error: 'Usuário não encontrado',
        email: userEmail
      }, { status: 404 });
    }
    
    const user = users.data[0];
    console.log('✅ Usuário encontrado:', user.id);
    
    // Metadados premium
    const premiumData = {
      plan: 'premium',
      subscription: 'premium',
      planActivatedAt: new Date().toISOString(),
      paymentStatus: 'completed',
      stripeCustomerId: 'manual_fix_' + Date.now(),
      planName: 'Premium Manual Fix'
    };
    
    // Atualizar usuário
    await clerk.users.updateUser(user.id, {
      publicMetadata: {
        ...user.publicMetadata,
        ...premiumData
      },
      privateMetadata: {
        ...user.privateMetadata,
        ...premiumData
      }
    });
    
    console.log('🎉 Usuário atualizado!');
    
    return NextResponse.json({
      success: true,
      message: 'Cliente corrigido com sucesso',
      userEmail,
      userId: user.id,
      updatedAt: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('❌ Erro:', error);
    return NextResponse.json({
      error: 'Erro interno',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

