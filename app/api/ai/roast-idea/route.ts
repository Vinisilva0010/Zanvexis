import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { idea } = body; // A ideia que o usuário digitou
    const apiKey = process.env.GOOGLE_API_KEY;

    console.log("🔥 Iniciando Idea Roaster...");

    if (!apiKey) {
      return NextResponse.json({ error: 'API Key não configurada' }, { status: 500 });
    }

    // 1. Detectar Modelo (Blindagem contra erro 404)
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    const listResponse = await fetch(listUrl);
    const listData = await listResponse.json();
    
    const availableModel = listData.models?.find((m: any) => 
      m.name.includes('gemini') && m.supportedGenerationMethods?.includes('generateContent')
    );

    if (!availableModel) throw new Error("Nenhum modelo Gemini encontrado.");
    const modelName = availableModel.name;

    // 2. O Prompt "Savage" (Selvagem)
    const promptText = `
      Act as a savage, cynical billionaire investor (like Kevin O'Leary mixed with Gordon Ramsay).
      I will give you a startup idea: "${idea}".
      
      Your job is to ROAST it brutally.
      
      Output a JSON object with exactly this structure:
      {
        "roasts": [
          "Brutal reason #1 why it will fail (be funny but mean)",
          "Brutal reason #2 why it will fail",
          "Brutal reason #3 why it will fail"
        ],
        "redemption": "One tiny specific way this *might* actually work (constructive feedback)"
      }
      
      STRICT JSON ONLY. No markdown.
    `;

    // 3. Gerar
    const generateUrl = `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${apiKey}`;
    const response = await fetch(generateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
    });

    const data = await response.json();
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error("Resposta vazia da IA");

    // Limpeza e Parse
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(text);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('❌ ERRO ROASTER:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}