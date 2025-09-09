/**
 * API de Debug para verificar variáveis de ambiente
 */

import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  console.log('🔍 Debug Environment Variables');
  
  const envVars = {
    // Clerk
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? 
      `${process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.substring(0, 20)}...` : 'MISSING',
    CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY ? 
      `${process.env.CLERK_SECRET_KEY.substring(0, 20)}...` : 'MISSING',
    
    // Stripe
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ? 
      `${process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.substring(0, 20)}...` : 'MISSING',
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY ? 
      `${process.env.STRIPE_SECRET_KEY.substring(0, 20)}...` : 'MISSING',
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET ? 
      `${process.env.STRIPE_WEBHOOK_SECRET.substring(0, 20)}...` : 'MISSING',
    
    // Node
    NODE_ENV: process.env.NODE_ENV || 'MISSING'
  };
  
  // Test Clerk import
  let clerkImportTest = 'UNKNOWN';
  try {
    const { auth } = await import('@clerk/nextjs/server');
    clerkImportTest = 'SUCCESS';
    
    // Test auth function
    try {
      const authResult = auth();
      clerkImportTest = `SUCCESS - userId: ${authResult.userId || 'null'}`;
    } catch (authError) {
      clerkImportTest = `SUCCESS (import) - AUTH_ERROR: ${authError instanceof Error ? authError.message : 'unknown'}`;
    }
  } catch (importError) {
    clerkImportTest = `IMPORT_ERROR: ${importError instanceof Error ? importError.message : 'unknown'}`;
  }
  
  const debug = {
    timestamp: new Date().toISOString(),
    environment: envVars,
    clerkImport: clerkImportTest,
    processEnvKeys: Object.keys(process.env).filter(key => 
      key.includes('CLERK') || key.includes('STRIPE')
    ).sort()
  };
  
  console.log('🔍 Environment Debug:', debug);
  
  return NextResponse.json(debug);
}
