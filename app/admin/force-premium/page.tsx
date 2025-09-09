'use client';

import { useState } from 'react';

export default function ForcePremiumPage() {
  const [userEmail, setUserEmail] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const forcePremium = async () => {
    if (!userEmail.trim()) {
      alert('Por favor, digite o email do usuário');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      console.log('🚀 Forçando Premium para:', userEmail);
      
      const response = await fetch('/api/admin/force-premium', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userEmail: userEmail.trim(),
          reason: reason.trim() || 'Atualização manual após pagamento'
        })
      });

      const data = await response.json();
      
      setResult({
        status: response.status,
        success: response.ok,
        data
      });

      if (response.ok) {
        console.log('✅ Premium forçado com sucesso:', data);
        setUserEmail('');
        setReason('');
      } else {
        console.error('❌ Erro ao forçar Premium:', data);
      }

    } catch (error) {
      console.error('❌ Erro na requisição:', error);
      setResult({
        status: 500,
        success: false,
        data: { error: error instanceof Error ? error.message : 'Erro desconhecido' }
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial', 
      maxWidth: '600px', 
      margin: '0 auto',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <h1 style={{ color: '#dc3545', marginBottom: '10px' }}>🚀 Forçar Status Premium</h1>
      <p style={{ color: '#6c757d', marginBottom: '30px' }}>
        Use esta ferramenta apenas quando o webhook do Stripe falhar após um pagamento confirmado.
      </p>

      <div style={{ 
        backgroundColor: 'white', 
        padding: '20px', 
        borderRadius: '8px', 
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h3>📧 Email do Usuário</h3>
        <input
          type="email"
          value={userEmail}
          onChange={(e) => setUserEmail(e.target.value)}
          placeholder="email@exemplo.com"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '16px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            marginBottom: '15px'
          }}
        />

        <h3>📝 Motivo (Opcional)</h3>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Ex: Pagamento confirmado manualmente no Stripe"
          rows={3}
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '14px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            marginBottom: '20px',
            resize: 'vertical'
          }}
        />

        <button
          onClick={forcePremium}
          disabled={loading || !userEmail.trim()}
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '16px',
            fontWeight: 'bold',
            color: 'white',
            backgroundColor: loading ? '#6c757d' : '#dc3545',
            border: 'none',
            borderRadius: '4px',
            cursor: loading || !userEmail.trim() ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? '⏳ Processando...' : '🚀 Forçar Premium'}
        </button>
      </div>

      {result && (
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          border: `2px solid ${result.success ? '#28a745' : '#dc3545'}`
        }}>
          <h3 style={{ color: result.success ? '#28a745' : '#dc3545' }}>
            {result.success ? '✅ Sucesso!' : '❌ Erro'}
          </h3>
          
          {result.success && (
            <div style={{ color: '#155724', marginBottom: '15px' }}>
              <strong>Usuário atualizado para Premium!</strong>
              <br />
              O usuário agora deve conseguir acessar as automações Premium.
            </div>
          )}

          <h4>📊 Resposta Completa:</h4>
          <pre style={{
            backgroundColor: '#f8f9fa',
            padding: '15px',
            borderRadius: '4px',
            fontSize: '12px',
            overflow: 'auto',
            border: '1px solid #e9ecef'
          }}>
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </div>
      )}

      <div style={{
        backgroundColor: '#fff3cd',
        border: '1px solid #ffeaa7',
        borderRadius: '8px',
        padding: '15px',
        marginTop: '20px'
      }}>
        <h3 style={{ color: '#856404' }}>⚠️ Quando Usar Esta Ferramenta:</h3>
        <ul style={{ color: '#856404' }}>
          <li>Cliente pagou no Stripe mas não teve acesso Premium</li>
          <li>Webhook do Stripe falhou ou não foi processado</li>
          <li>Pagamento foi confirmado manualmente no dashboard do Stripe</li>
        </ul>
        
        <h3 style={{ color: '#856404' }}>🔍 Como Verificar se Precisa Usar:</h3>
        <ol style={{ color: '#856404' }}>
          <li>Confirme o pagamento no dashboard do Stripe</li>
          <li>Verifique se o usuário ainda recebe erro de "Premium necessário"</li>
          <li>Use esta ferramenta para corrigir o status</li>
        </ol>
      </div>
    </div>
  );
}

