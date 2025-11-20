import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { topic, platform, vibe } = body;
    const apiKey = process.env.GOOGLE_API_KEY;

    console.log("🤖 Iniciando HookMaster (Modo Auto-Detect)...");

    if (!apiKey) {
      return NextResponse.json({ error: 'API Key não configurada' }, { status: 500 });
    }

    // PASSO 1: Perguntar ao Google qual modelo está disponível
    // Isso evita o erro 404 de "Model not found"
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    
    const listResponse = await fetch(listUrl);
    const listData = await listResponse.json();

    if (!listResponse.ok) {
      console.error("❌ Erro ao listar modelos:", listData);
      throw new Error("Sua chave API é válida, mas não tem permissão para listar modelos.");
    }

    // Procura o primeiro modelo que sirva para gerar texto (Flash ou Pro)
    const availableModel = listData.models?.find((m: any) => 
      m.name.includes('gemini') && m.supportedGenerationMethods?.includes('generateContent')
    );

    if (!availableModel) {
      throw new Error("Nenhum modelo Gemini encontrado na sua conta.");
    }

    const modelName = availableModel.name; // Ex: 'models/gemini-1.5-flash-001'
    console.log(`✅ Modelo detectado automaticamente: ${modelName}`);

    // PASSO 2: Usar o modelo detectado para gerar o Hook
    const promptText = `
      Act as a viral marketing expert.
      Generate 5 viral hooks (opening sentences) for a ${platform} post about "${topic}".
      Tone: ${vibe}.
      
      STRICT RULE: Output ONLY a JSON array of strings. Example: ["Hook 1", "Hook 2"].
      Do not write "json" or markdown code blocks. Just the raw array.
    `;

    const generateUrl = `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${apiKey}`;

    const response = await fetch(generateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("❌ Erro na Geração:", data);
      throw new Error(data.error?.message || 'Erro ao gerar conteúdo');
    }

    // Extração e Limpeza
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) throw new Error("Resposta vazia da IA");

    console.log("📝 Resposta Recebida!");
    
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();

    let hooks;
    try {
      hooks = JSON.parse(text);
    } catch (e) {
      hooks = [
        `Stop scrolling if you care about ${topic}.`,
        `The truth about ${topic} nobody tells you.`,
        `Why 99% of people fail at ${topic}.`,
        `This simple hack changed my ${topic} forever.`,
        `Unpopular opinion: ${topic} is dead.`
      ];
    }

    return NextResponse.json({ hooks });

  } catch (error: any) {
    console.error('❌ ERRO FATAL:', error.message);
    // Retorna um erro amigável para não quebrar o front
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}