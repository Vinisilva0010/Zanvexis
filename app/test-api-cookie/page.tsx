'use client';

import { useUser } from '@clerk/nextjs';
import { useState } from 'react';

export default function TestApiCookiePage() {
  const { user, isSignedIn } = useUser();
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testApiKey = async () => {
    setLoading(true);
    setResponse(null);
    
    try {
      console.log('🧪 Testando API Key Cookie - User:', { 
        isSignedIn, 
        userId: user?.id, 
        email: user?.emailAddresses?.[0]?.emailAddress 
      });
      
      const res = await fetch('/api/user/api-key-cookie', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // Importante para incluir cookies
      });
      
      console.log('📡 Response status:', res.status);
      console.log('📡 Response headers:', Object.fromEntries(res.headers.entries()));
      
      const data = await res.json();
      console.log('📊 Response data:', data);
      
      setResponse({
        status: res.status,
        ok: res.ok,
        data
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
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🧪 Teste de API Key - Método Cookie</h1>
      
      <div style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ddd' }}>
        <h2>Status do Usuário:</h2>
        <p><strong>Logado:</strong> {isSignedIn ? '✅ Sim' : '❌ Não'}</p>
        <p><strong>User ID:</strong> {user?.id || 'N/A'}</p>
        <p><strong>Email:</strong> {user?.emailAddresses?.[0]?.emailAddress || 'N/A'}</p>
        <p><strong>Public Metadata:</strong> {JSON.stringify(user?.publicMetadata, null, 2)}</p>
        <p><strong>Private Metadata:</strong> {JSON.stringify(user?.privateMetadata, null, 2)}</p>
      </div>
      
      <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#e7f3ff', border: '1px solid #0066cc' }}>
        <h3>🔍 Diferença desta API:</h3>
        <p>• Esta versão usa <strong>cookies</strong> e <strong>Clerk Backend Client</strong></p>
        <p>• Busca diretamente por email se necessário</p>
        <p>• Contorna problemas de SSR do Clerk</p>
      </div>
      
      <button 
        onClick={testApiKey} 
        disabled={loading}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: '#28a745', 
          color: 'white', 
          border: 'none', 
          borderRadius: '5px',
          cursor: loading ? 'not-allowed' : 'pointer'
        }}
      >
        {loading ? '⏳ Testando...' : '🧪 Testar API Key (Cookie)'}
      </button>
      
      {response && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: response.error ? '#f8d7da' : '#d4edda',
          border: `1px solid ${response.error ? '#f5c6cb' : '#c3e6cb'}`,
          borderRadius: '5px'
        }}>
          <h3>Resposta da API:</h3>
          <pre style={{ fontSize: '12px', overflow: 'auto' }}>
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
