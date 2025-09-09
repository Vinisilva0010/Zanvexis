// Script para corrigir cliente específico
// Execute: node fix-client.js

const fixClient = async () => {
  try {
    const response = await fetch('http://localhost:3000/api/admin/force-premium', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userEmail: 'viniciusdasilvapontual@gmail.com',
        reason: 'Pagamento confirmado - correção via script'
      })
    });

    const result = await response.json();
    console.log('🚀 Resultado:', result);
    
    if (response.ok) {
      console.log('✅ Cliente corrigido com sucesso!');
    } else {
      console.log('❌ Erro:', result);
    }
  } catch (error) {
    console.error('❌ Erro na requisição:', error);
  }
};

fixClient();

