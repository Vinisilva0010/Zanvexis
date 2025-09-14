import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Minimize2, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface Message {
  id: number;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

interface KnowledgeItem {
  keywords: string[];
  response: string;
}

interface KnowledgeBase {
  [key: string]: KnowledgeItem;
}

const ZanvexisChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(true); // Estado para controlar a visibilidade das perguntas
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'bot',
      content: '👋 Olá! Sou o assistente virtual da Zanvexis, agora com a tecnologia Gemini. Como posso ajudá-lo hoje?',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Base de conhecimento da Zanvexis
  const knowledgeBase: KnowledgeBase = {
    empresa: {
      keywords: ['empresa', 'zanvexis', 'sobre', 'quem', 'história', 'fundação'],
      response: `A Zanvexis é uma empresa inovadora especializada em automações e sistemas inteligentes. Oferecemos soluções em IA, automação de processos e ferramentas que transformam a produtividade empresarial. Nossa missão é democratizar a tecnologia e torná-la acessível para todos os tipos de negócios.`
    },
    automacoes_gratis: {
      keywords: ['automações gratuitas', 'grátis', 'free', 'gratuito', 'sem custo', 'automação gratis'],
      response: `Temos várias automações 100% gratuitas! Incluem ferramentas de produtividade, organizadores, calculadoras e muito mais. Todas podem ser usadas sem cadastro ou limitações. Acesse nossa seção "Automações" no menu principal para explorar todas as opções disponíveis.`
    },
    automacoes_premium: {
      keywords: ['premium', 'pago', 'automações pro', 'avançado', 'pro'],
      response: `Nossas automações premium incluem recursos avançados como IA, integrações com APIs, relatórios detalhados e funcionamento offline. Por apenas R$ 50/mês você tem acesso ilimitado a todas as 12+ automações premium, incluindo CRM, Analytics Pro, WhatsApp Bot e muito mais.`
    },
    planos: {
      keywords: ['plano', 'preço', 'valor', 'custo', 'assinatura', 'mensalidade', 'pagamento'],
      response: `Oferecemos dois tipos de acesso:\n\n📱 **Gratuito**: Automações básicas, sem limitações\n💎 **Premium (R$ 50/mês)**:\n- Todas as automações premium\n- Recursos com IA avançada\n- Integrações externas\n- Suporte prioritário\n- Funcionamento offline\n- Relatórios detalhados\n\nO plano premium tem 7 dias de teste gratuito!`
    },
    setup: {
      keywords: ['setup', 'personalizar', 'organizar', 'fluxo', 'sequência'],
      response: `O Setup é uma funcionalidade incrível onde você pode organizar suas automações favoritas em um fluxo personalizado! Adicione quantas automações quiser, organize na ordem desejada e execute todas de uma vez. É perfeito para criar rotinas produtivas. Acesse o menu "Setup" para começar.`
    },
    suporte: {
      keywords: ['suporte', 'ajuda', 'problema', 'erro', 'bug', 'não funciona', 'dúvida técnica'],
      response: `Nosso suporte está sempre disponível! Para problemas técnicos:\n\n🔧 **Usuários gratuitos**: Suporte via chat e email\n⚡ **Usuários premium**: Suporte prioritário 24/7\n\nEntre em contato pelo menu "Contato" ou email suporte@zanvexis.com. Descreva o problema detalhadamente para que possamos ajudar rapidamente.`
    },
    como_usar: {
      keywords: ['como usar', 'tutorial', 'começar', 'iniciar', 'primeira vez', 'passo a passo'],
      response: `É muito simples usar a Zanvexis:\n\n1️⃣ **Explore**: Navegue pelas automações gratuitas e premium\n2️⃣ **Teste**: Use as automações gratuitas sem cadastro\n3️⃣ **Cadastre-se**: Para usar automações premium\n4️⃣ **Organize**: Crie seu setup personalizado\n5️⃣ **Execute**: Use individualmente ou em lote\n\nCada automação tem instruções específicas na tela!`
    },
    seguranca: {
      keywords: ['segurança', 'dados', 'privacidade', 'proteção', 'seguro', 'criptografia'],
      response: `A segurança é nossa prioridade! Utilizamos:\n\n🔐 Criptografia de nível militar\n🛡️ Proteção de dados enterprise\n🔒 Não compartilhamos informações pessoais\n💾 Backups seguros automáticos\n🌐 Conexões HTTPS seguras\n\nSeus dados ficam protegidos e você tem controle total sobre eles.`
    },
    contato: {
      keywords: ['contato', 'falar', 'vendas', 'comercial', 'telefone', 'whatsapp'],
      response: `Entre em contato conosco:\n\n📧 **Email**: contato@zanvexis.com\n💬 **WhatsApp**: (disponível no site)\n🌐 **Site**: Seção "Contato"\n💼 **Vendas**: Para soluções personalizadas\n📞 **Suporte**: Atendimento especializado\n\nEstamos sempre prontos para ajudar!`
    },
    api: {
      keywords: ['api', 'integração', 'conectar', 'webhook', 'desenvolvimento'],
      response: `Para usuários premium, oferecemos:\n\n🔌 **API Keys** para integrações\n🔗 **Webhooks** para automações\n⚙️ **Conectores** com principais plataformas\n📊 **Endpoints** para dados em tempo real\n\nEntre em contato para documentação técnica detalhada e exemplos de implementação.`
    },
    loja: {
      keywords: ['loja', 'produtos', 'comprar', 'desconto', 'oferta'],
      response: `Nossa loja oferece produtos de tecnologia com descontos exclusivos! Encontre equipamentos, softwares e acessórios selecionados especialmente para aumentar sua produtividade. Acesse o menu "Loja" para ver as ofertas atuais.`
    },
    token: {
      keywords: ['token', 'zvx', 'moeda', 'crypto', 'criptomoeda'],
      response: `O ZVX Token é nossa criptomoeda em desenvolvimento! Será usado para:\n\n💰 Pagamentos na plataforma\n🎁 Recompensas por uso\n🔥 Descontos especiais\n📈 Sistema de fidelidade\n\nAinda estamos desenvolvendo, mas você já pode acompanhar o progresso no menu "ZVX Token".`
    },
    crm: {
      keywords: ['crm', 'clientes', 'vendas', 'leads', 'contatos'],
      response: `Nosso CRM Inteligente é uma das automações premium mais populares! Inclui:\n\n👥 Gestão completa de contatos\n📧 Automação de follow-up\n📊 Pipeline de vendas visual\n💬 Integração com WhatsApp\n📈 Relatórios de conversão\n\nPerfeito para organizar e aumentar suas vendas!`
    },
    analytics: {
      keywords: ['analytics', 'análise', 'dados', 'relatórios', 'excel'],
      response: `O Analytics Pro transforma planilhas Excel em análises poderosas! Recursos:\n\n📊 Visualizações modernas\n🤖 Insights automáticos com IA\n📈 Gráficos interativos\n💾 Multiple formatos de export\n📋 Relatórios profissionais\n\nIdeal para quem trabalha com dados e precisa de insights rápidos!`
    }
  };

  const findBestResponse = (userMessage: string): string | null => {
    const message = userMessage.toLowerCase().trim();
    if (message.match(/^(oi|olá|ola|hey|ei|bom dia|boa tarde|boa noite|eae)/)) {
      return "Olá! 👋 Bem-vindo à Zanvexis! Sou seu assistente virtual e estou aqui para esclarecer todas suas dúvidas sobre nossas automações, planos e como nossa plataforma pode transformar sua produtividade. O que gostaria de saber?";
    }
    if (message.match(/(obrigado|obrigada|valeu|brigado|thanks)/)) {
      return "Por nada! 😊 Fico feliz em ajudar! Se tiver mais alguma dúvida sobre a Zanvexis, nossas automações ou qualquer outra coisa, é só perguntar. Estou sempre aqui!";
    }
    let bestMatch: KnowledgeItem | null = null;
    let bestScore = 0;
    for (const [, data] of Object.entries(knowledgeBase)) {
      let score = 0;
      for (const keyword of data.keywords) {
        if (message.includes(keyword.toLowerCase())) {
          score += 5;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = data;
      }
    }
    if (bestMatch !== null && bestScore > 0) {
      return bestMatch.response;
    }
    return null;
  };
  
  const fetchGeminiResponse = async (userMessage: string, systemInstruction: string) => {
    const apiKey = "";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: userMessage }] }],
      systemInstruction: { parts: [{ text: systemInstruction }] },
    };
    
    let attempts = 0;
    const maxAttempts = 3;
    while (attempts < maxAttempts) {
        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.status === 429 || response.status >= 500) {
                throw new Error(`API Error: ${response.status}`);
            }

            if (!response.ok) {
                console.error("API Error Response:", await response.text());
                return "Desculpe, estou com um pouco de dificuldade para me conectar. Poderia tentar novamente?";
            }

            const result = await response.json();
            const candidate = result.candidates?.[0];
            return candidate?.content?.parts?.[0]?.text || "Não consegui pensar numa resposta. Pode reformular a pergunta?";
        } catch (error) {
            attempts++;
            if (attempts >= maxAttempts) {
                console.error("Fetch Error after multiple attempts:", error);
                return "Ocorreu um erro ao tentar obter uma resposta. Por favor, verifique a sua conexão.";
            }
            const delay = Math.pow(2, attempts) * 200;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
    return "Falha ao conectar com a IA após múltiplas tentativas. Por favor, tente mais tarde.";
  };

  const handleSendMessage = async (messageContent?: string) => {
    const finalMessage = (messageContent || inputMessage).trim();
    if (!finalMessage) return;

    const userMessage: Message = { id: Date.now(), type: 'user', content: finalMessage, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    if (!messageContent) setInputMessage('');
    setIsTyping(true);

    const localResponse = findBestResponse(finalMessage);
    let botResponseContent: string;

    if (localResponse) {
      botResponseContent = localResponse;
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));
    } else {
      const systemPrompt = `Você é um assistente virtual amigável e prestativo para a Zanvexis, uma empresa de automação e sistemas inteligentes. Sua base de conhecimento é: ${JSON.stringify(knowledgeBase)}. Responda à pergunta do usuário de forma concisa e útil, em português (Brasil). Se a pergunta for totalmente fora do tópico (ex: "qual a capital de Portugal?"), diga educadamente que só pode ajudar com assuntos relacionados à Zanvexis.`;
      botResponseContent = await fetchGeminiResponse(finalMessage, systemPrompt);
    }
    
    const botMessage: Message = { id: Date.now() + 1, type: 'bot', content: botResponseContent, timestamp: new Date() };
    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };
  
  const handleCreativeRequest = async () => {
    const finalMessage = inputMessage.trim();
    if (!finalMessage) return;
    
    const userPrompt = `Gerar ideias para: ${finalMessage}`;
    const userMessage: Message = { id: Date.now(), type: 'user', content: userPrompt, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    const systemPrompt = `Você é um especialista em estratégia e inovação da Zanvexis. Sua tarefa é gerar 3 ideias criativas e práticas sobre como uma pequena ou média empresa pode usar o seguinte conceito ou ferramenta para crescer ou melhorar a eficiência: "${finalMessage}". Formate a resposta como uma lista com marcadores (usando emojis). Responda em português (Brasil).`;
    const botResponseContent = await fetchGeminiResponse(finalMessage, systemPrompt);

    const botMessage: Message = { id: Date.now() + 1, type: 'bot', content: botResponseContent, timestamp: new Date() };
    setMessages(prev => [...prev, botMessage]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    "Como usar as automações?", 
    "Qual o preço do plano premium?", 
    "Como funciona o Setup?", 
    "É seguro usar a plataforma?",
    "Como posso entrar em contato?",
    "O que é o ZVX Token?",
    "Preciso de suporte técnico"
  ];

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
        {showTooltip && (
          <div className="absolute bottom-full right-0 mb-2 bg-dark-bg border border-cyber-blue/30 rounded-lg p-3 shadow-xl max-w-xs animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-300 font-tech">Tire suas dúvidas aqui</p>
              <button onClick={() => setShowTooltip(false)} className="ml-3 text-gray-400 hover:text-white transition-colors"><X className="h-3 w-3" /></button>
            </div>
            <div className="absolute bottom-0 right-6 transform translate-y-1/2 rotate-45 w-2 h-2 bg-dark-bg border-r border-b border-cyber-blue/30"></div>
          </div>
        )}
        <button onClick={() => { setIsOpen(true); setShowTooltip(false); }} className="bg-gradient-to-r from-cyber-blue to-cyber-purple p-3 sm:p-4 rounded-full shadow-2xl hover:shadow-cyber-blue/25 transition-all duration-300 group">
          <div className="text-2xl">🤖</div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-green rounded-full animate-pulse"></div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-4 z-50">
        <div className={`bg-[#0a0a1a] border border-cyber-blue/30 shadow-2xl flex flex-col transition-all duration-300 ${isMinimized ? 'w-80 h-16 rounded-xl' : 'w-full h-full rounded-none sm:rounded-xl sm:w-96 sm:h-[600px] sm:max-h-[85vh] max-w-md'}`}>
            <div className="flex items-center justify-between p-4 border-b border-cyber-blue/30 bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 sm:rounded-t-xl">
                <div className="flex items-center space-x-3">
                    <div className="relative"><div className="text-xl">🤖</div><div className="absolute -top-1 -right-1 w-3 h-3 bg-cyber-green rounded-full animate-pulse"></div></div>
                    <div><h3 className="font-tech font-bold text-white text-sm sm:text-base">Assistente Zanvexis</h3><p className="text-xs text-cyber-green">Online com Gemini</p></div>
                </div>
                <div className="flex items-center space-x-2">
                    <button onClick={() => setIsMinimized(!isMinimized)} className="p-1 hover:bg-cyber-blue/20 rounded transition-colors hidden sm:block"><Minimize2 className="h-4 w-4 text-gray-400" /></button>
                    <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-red-500/20 rounded transition-colors"><X className="h-4 w-4 text-gray-400" /></button>
                </div>
            </div>
            {!isMinimized && (
                <>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-surface/20">
                        {messages.map((message) => (
                            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`flex items-start space-x-2 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                                    <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.type === 'bot' ? 'bg-cyber-blue/20' : 'bg-cyber-purple/20'}`}>
                                        {message.type === 'bot' ? (<div className="text-sm">🤖</div>) : (<User className="h-3 w-3 sm:h-4 sm:w-4 text-cyber-purple" />)}
                                    </div>
                                    <div className={`p-3 rounded-lg ${message.type === 'bot' ? 'bg-dark-bg border border-cyber-blue/30' : 'bg-cyber-purple/20 border border-cyber-purple/30'}`}>
                                        <p className="text-xs sm:text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{message.content}</p>
                                        <p className="text-xs text-gray-500 mt-2 text-right">{message.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="flex items-center space-x-2">
                                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-cyber-blue/20 flex items-center justify-center"><div className="text-sm">🤖</div></div>
                                    <div className="bg-dark-bg border border-cyber-blue/30 rounded-lg p-3">
                                        <div className="flex space-x-1">
                                            <div className="w-2 h-2 bg-cyber-blue rounded-full animate-bounce"></div>
                                            <div className="w-2 h-2 bg-cyber-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-2 h-2 bg-cyber-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    {/* ATUALIZAÇÃO: Seção de Perguntas Frequentes agora é colapsável */}
                    <div className="px-4 py-3 border-t border-cyber-blue/20">
                        <button 
                            onClick={() => setIsQuickActionsOpen(!isQuickActionsOpen)}
                            className="w-full flex justify-between items-center text-left text-gray-400 hover:text-white transition-colors"
                        >
                            <p className="text-xs font-medium">Perguntas Frequentes</p>
                            {isQuickActionsOpen 
                                ? <ChevronUp className="h-4 w-4 transition-transform duration-300" /> 
                                : <ChevronDown className="h-4 w-4 transition-transform duration-300" />
                            }
                        </button>
                        <div className={`transition-all duration-500 ease-in-out overflow-y-hidden ${isQuickActionsOpen ? 'max-h-48 mt-3' : 'max-h-0'}`}>
                            <div className="flex flex-wrap justify-center gap-2">
                                {quickActions.map((action, index) => (
                                    <button 
                                        key={index} 
                                        onClick={() => handleSendMessage(action)} 
                                        className="text-xs bg-cyber-blue/10 border border-cyber-blue/30 rounded-full px-3 py-1.5 text-cyber-blue hover:bg-cyber-blue/20 transition-colors"
                                    >
                                        {action}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="p-4 border-t border-cyber-blue/30 bg-dark-bg sm:rounded-b-xl">
                        <div className="flex items-center space-x-2">
                            <textarea ref={inputRef} value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} onKeyPress={handleKeyPress} placeholder="Digite sua mensagem..." rows={1} className="flex-1 bg-dark-surface/50 border border-cyber-blue/30 rounded-lg px-3 py-2 text-white placeholder-gray-400 text-sm resize-none focus:ring-2 focus:ring-cyber-blue/50 focus:border-transparent transition-all" />
                            <button onClick={handleCreativeRequest} disabled={!inputMessage.trim()} className="p-2 bg-cyber-purple hover:bg-cyber-purple/80 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors flex-shrink-0">
                                <Sparkles className="h-4 w-4 text-white" />
                            </button>
                            <button onClick={() => handleSendMessage()} disabled={!inputMessage.trim()} className="p-2 bg-cyber-blue hover:bg-cyber-blue/80 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors flex-shrink-0">
                                <Send className="h-4 w-4 text-white" />
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    </div>
  );
};

export default ZanvexisChatbot;

