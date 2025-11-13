'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';

interface ActivationStatus {
  success: boolean;
  message: string;
  attempts: number;
  method?: string;
}

function CheckoutSuccessContent() {
  const [status, setStatus] = useState<ActivationStatus>({
    success: false,
    message: 'Ativando seu plano Premium...',
    attempts: 0
  });
  const [isActivating, setIsActivating] = useState(true);
  
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isLoaded } = useUser();

  // Obter dados da URL
  const sessionId = searchParams.get('session_id');
  const customerId = searchParams.get('customer_id');
  const subscriptionId = searchParams.get('subscription_id');

  useEffect(() => {
    if (!isLoaded || !user) return;

    console.log('🎉 Checkout Success - Iniciando ativação automática');
    console.log('📊 Dados da URL:', { sessionId, customerId, subscriptionId });

    activatePremiumWithRetry();
  }, [isLoaded, user, sessionId]);

  const activatePremiumWithRetry = async () => {
    const maxAttempts = 5;
    let attempt = 0;

    while (attempt < maxAttempts && !status.success) {
      attempt++;
      
      setStatus(prev => ({
        ...prev,
        message: `Ativando Premium... (tentativa ${attempt}/${maxAttempts})`,
        attempts: attempt
      }));

      console.log(`🔄 Tentativa ${attempt}/${maxAttempts} de ativação`);

      try {
        // MÉTODO 1: Força Premium após pagamento
        const forceResponse = await fetch('/api/force-premium-after-payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sessionId,
            customerId,
            subscriptionId,
            planName: 'Premium',
            amount: 97,
            currency: 'BRL'
          })
        });

        if (forceResponse.ok) {
          const data = await forceResponse.json();
          console.log('✅ Força Premium sucesso:', data);
          
          setStatus({
            success: true,
            message: 'Plano Premium ativado com sucesso!',
            attempts: attempt,
            method: 'force-premium'
          });
          
          setIsActivating(false);
          
          // Aguardar 3 segundos e redirecionar
          setTimeout(() => {
            router.push('/automacoes-pro');
          }, 3000);
          
          return;
        }

        // MÉTODO 2: Auto-upgrade como backup
        if (attempt >= 2) {
          console.log('🔄 Tentando auto-upgrade como backup...');
          
          const autoResponse = await fetch('/api/auto-upgrade', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              stripeSessionId: sessionId,
              customerId,
              subscriptionId
            })
          });

          if (autoResponse.ok) {
            const data = await autoResponse.json();
            console.log('✅ Auto-upgrade sucesso:', data);
            
            setStatus({
              success: true,
              message: 'Plano Premium ativado com sucesso!',
              attempts: attempt,
              method: 'auto-upgrade'
            });
            
            setIsActivating(false);
            
            setTimeout(() => {
              router.push('/automacoes-pro');
            }, 3000);
            
            return;
          }
        }

        // MÉTODO 3: Quick-fix como último recurso
        if (attempt >= 4) {
          console.log('🆘 Usando quick-fix como último recurso...');
          
          const quickFixResponse = await fetch('/api/admin/quick-fix', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              userEmail: user?.emailAddresses?.[0]?.emailAddress
            })
          });

          if (quickFixResponse.ok) {
            const data = await quickFixResponse.json();
            console.log('✅ Quick-fix sucesso:', data);
            
            setStatus({
              success: true,
              message: 'Plano Premium ativado com sucesso!',
              attempts: attempt,
              method: 'quick-fix'
            });
            
            setIsActivating(false);
            
            setTimeout(() => {
              router.push('/automacoes-pro');
            }, 3000);
            
            return;
          }
        }

        // Aguardar entre tentativas
        await new Promise(resolve => setTimeout(resolve, 2000));

      } catch (error) {
        console.error(`❌ Erro na tentativa ${attempt}:`, error);
      }
    }

    // Se chegou aqui, todas as tentativas falharam
    setStatus({
      success: false,
      message: 'Erro na ativação. Contate o suporte.',
      attempts: maxAttempts,
      method: 'failed'
    });
    
    setIsActivating(false);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {isActivating ? (
          // Estado de ativação
          <>
            <div className="w-16 h-16 mx-auto mb-6">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-green-200 border-t-green-600"></div>
            </div>
            
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Ativando seu Plano Premium
            </h1>
            
            <p className="text-gray-600 mb-6">
              {status.message}
            </p>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-700">
                ✅ Pagamento confirmado<br/>
                🔄 Ativando acesso às automações...
              </p>
            </div>
            
            {status.attempts > 0 && (
              <div className="text-xs text-gray-500">
                Tentativa {status.attempts}/5
              </div>
            )}
          </>
        ) : status.success ? (
          // Estado de sucesso
          <>
            <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold text-green-800 mb-4">
              🎉 Assinatura Confirmada!
            </h1>
            
            <p className="text-gray-600 mb-6">
              Parabéns! Seu plano Professional foi ativado com sucesso.
            </p>
            
            <div className="bg-green-50 rounded-lg p-4 mb-4">
              <p className="text-sm text-green-700 font-semibold mb-2">
                ✅ Pagamento processado<br/>
                ✅ Acesso Premium liberado<br/>
                ✅ Automações disponíveis
              </p>
            </div>

            {/* Informações sobre período de teste */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-5 mb-4">
              <div className="flex items-start mb-3">
                <svg className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div className="text-left">
                  <h3 className="font-bold text-blue-900 mb-2">⏰ Período de Teste de 7 Dias</h3>
                  <p className="text-sm text-blue-800 mb-2">
                    Você ganhou <strong>7 dias de teste grátis</strong>! Aproveite todos os recursos premium sem custo.
                  </p>
                  <p className="text-sm text-blue-800 font-semibold">
                    ⚠️ Após 7 dias, a cobrança será realizada automaticamente se você não cancelar.
                  </p>
                </div>
              </div>
            </div>

            {/* Informações de cancelamento */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
              <h3 className="font-bold text-yellow-900 mb-2 text-sm">💡 Precisa Cancelar?</h3>
              <p className="text-xs text-yellow-800 mb-3">
                Você pode cancelar a qualquer momento durante o período de teste sem nenhum custo.
              </p>
              <div className="space-y-2 text-xs text-yellow-800">
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                  <span><strong>Email:</strong> zanvexistech@gmail.com</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                  </svg>
                  <span><strong>WhatsApp:</strong> Entre em contato pela página de contatos</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span><strong>Página de Contatos:</strong> <a href="/contato" className="underline font-semibold">Clique aqui</a></span>
                </div>
              </div>
              <p className="text-xs text-yellow-900 font-semibold mt-3">
                ✨ Cancelamos no mesmo momento quando você entrar em contato!
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => router.push('/automacoes-pro')}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors w-full"
              >
                Acessar Automações Premium
              </button>
              
              <button
                onClick={() => router.push('/cancelar-assinatura')}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors w-full text-sm"
              >
                Cancelar Assinatura
              </button>
            </div>
          </>
        ) : (
          // Estado de erro
          <>
            <div className="w-16 h-16 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </div>
            
            <h1 className="text-2xl font-bold text-red-800 mb-4">
              Erro na Ativação
            </h1>
            
            <p className="text-gray-600 mb-6">
              Houve um problema na ativação automática do seu plano.<br/>
              Seu pagamento foi processado com sucesso.
            </p>
            
            <div className="bg-yellow-50 rounded-lg p-4 mb-6">
              <p className="text-sm text-yellow-700">
                ⚠️ Ativação manual necessária<br/>
                📧 Entre em contato conosco<br/>
                💬 WhatsApp: (11) 99999-9999
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => router.push('/contato')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors w-full"
              >
                Contatar Suporte
              </button>
              
              <button
                onClick={() => router.push('/automacoes-pro')}
                className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors w-full"
              >
                Tentar Acessar Automações
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando...</p>
        </div>
      </div>
    }>
      <CheckoutSuccessContent />
    </Suspense>
  );
}
