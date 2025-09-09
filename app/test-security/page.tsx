'use client';

import { useUser } from '@clerk/nextjs';
import { useState } from 'react';

export default function TestSecurityPage() {
  const { user, isSignedIn } = useUser();
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testSecurity = async () => {
    setLoading(true);
    setResponse(null);
    
    try {
      console.log('🔒 Testando Segurança - User:', { 
        isSignedIn, 
        userId: user?.id, 
        email: user?.emailAddresses?.[0]?.emailAddress,
        publicMetadata: user?.publicMetadata,
        privateMetadata: user?.privateMetadata
      });
      
      const res = await fetch('/api/user/api-key-cookie', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });
      
      console.log('📡 Response status:', res.status);
      
      const data = await res.json();
      console.log('📊 Response data:', data);
      
      setResponse({
        status: res.status,
        ok: res.ok,
        data,
        timestamp: new Date().toISOString()
      });
      
    } catch (error) {
      console.error('❌ Erro:', error);
      setResponse({
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '800px' }}>
      <h1>🔒 Teste de Segurança - Verificação Premium</h1>
      
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#fff3cd', border: '1px solid #ffeaa7', borderRadius: '5px' }}>
        <h3>⚠️ PROPÓSITO DO TESTE:</h3>
        <p>Este teste verifica se apenas usuários que <strong>realmente pagaram</strong> conseguem acessar funcionalidades Premium.</p>
      </div>
      
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <h2>Status do Usuário Atual:</h2>
        <p><strong>Logado:</strong> {isSignedIn ? '✅ Sim' : '❌ Não'}</p>
        <p><strong>User ID:</strong> {user?.id || 'N/A'}</p>
        <p><strong>Email:</strong> {user?.emailAddresses?.[0]?.emailAddress || 'N/A'}</p>
        
        <h3>🔍 Metadata de Pagamento:</h3>
        <div style={{ backgroundColor: '#f8f9fa', padding: '10px', marginTop: '10px' }}>
          <p><strong>Public Metadata:</strong></p>
          <pre style={{ fontSize: '12px' }}>{JSON.stringify(user?.publicMetadata, null, 2)}</pre>
          
          <p><strong>Private Metadata:</strong></p>
          <pre style={{ fontSize: '12px' }}>{JSON.stringify(user?.privateMetadata, null, 2)}</pre>
        </div>
      </div>
      
      <button 
        onClick={testSecurity} 
        disabled={loading}
        style={{ 
          padding: '15px 30px', 
          backgroundColor: loading ? '#6c757d' : '#dc3545', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '16px'
        }}
      >
        {loading ? '⏳ Testando Segurança...' : '🔒 Testar Acesso Premium'}
      </button>
      
      {response && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: response.status === 403 ? '#d4edda' : (response.status === 200 ? '#f8d7da' : '#fff3cd'),
          border: `1px solid ${response.status === 403 ? '#c3e6cb' : (response.status === 200 ? '#f5c6cb' : '#ffeaa7')}`,
          borderRadius: '5px'
        }}>
          <h3>🔍 Resultado do Teste de Segurança:</h3>
          
          {response.status === 403 && (
            <div style={{ color: '#155724', marginBottom: '10px' }}>
              <strong>✅ SEGURANÇA OK:</strong> Usuário sem Premium foi BLOQUEADO corretamente!
            </div>
          )}
          
          {response.status === 200 && (
            <div style={{ color: '#721c24', marginBottom: '10px' }}>
              <strong>⚠️ ATENÇÃO:</strong> Usuário conseguiu acesso Premium! Verificar se realmente pagou.
            </div>
          )}
          
          <h4>📊 Resposta Completa:</h4>
          <pre style={{ fontSize: '11px', overflow: 'auto', backgroundColor: '#f8f9fa', padding: '10px' }}>
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
      
      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#e7f3ff', border: '1px solid #0066cc', borderRadius: '5px' }}>
        <h3>📋 Interpretação dos Resultados:</h3>
        <ul>
          <li><strong>Status 403:</strong> ✅ Usuário bloqueado (segurança funcionando)</li>
          <li><strong>Status 200:</strong> ⚠️ Usuário tem acesso Premium (verificar se pagou)</li>
          <li><strong>Status 401:</strong> ❌ Usuário não logado</li>
        </ul>
      </div>
    </div>
  );
}

