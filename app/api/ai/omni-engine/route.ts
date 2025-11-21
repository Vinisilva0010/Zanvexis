import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { content, tone } = body;
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) return NextResponse.json({ error: 'API Key missing' }, { status: 500 });

    // 1. Auto-Detect Model (A Lógica Blindada)
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    const listResponse = await fetch(listUrl);
    const listData = await listResponse.json();
    
    const availableModel = listData.models?.find((m: any) => 
      m.name.includes('gemini') && m.supportedGenerationMethods?.includes('generateContent')
    );
    const modelName = availableModel ? availableModel.name : 'models/gemini-pro';

    // 2. O Prompt "Multi-Agente"
    const promptText = `
      You are the Omni-Content Engine, an elite AI marketing team.
      
      INPUT TEXT/IDEA: "${content}"
      TONE: ${tone}
      
      TASK: Transform this input into 4 distinct content formats suitable for a US Audience (English).
      
      OUTPUT FORMAT: A single JSON object with exactly these keys:
      {
        "twitter_thread": ["Tweet 1 (Hook)", "Tweet 2", "Tweet 3", "Tweet 4 (Conclusion)"],
        "linkedin_post": "A professional, engaging post with line breaks and hashtags.",
        "tiktok_script": "A 30-second video script with [Visual Cues] and (Spoken Audio).",
        "newsletter_email": "A subject line and body text for an email newsletter."
      }
      
      RULES:
      - English Only.
      - No markdown code blocks. Just raw JSON.
      - Be high-value and engaging.
    `;

    // 3. Geração
    const generateUrl = `https://generativelanguage.googleapis.com/v1beta/${modelName}:generateContent?key=${apiKey}`;
    const response = await fetch(generateUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
    });

    const data = await response.json();
    let text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error("No response from AI");

    // Limpeza e Parse
    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(text);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('❌ OMNI ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}