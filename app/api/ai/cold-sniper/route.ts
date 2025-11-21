import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { targetName, targetCompany, context, myOffer } = body;
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) return NextResponse.json({ error: 'API Key missing' }, { status: 500 });

    // 1. Auto-Detect Model
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    const listResponse = await fetch(listUrl);
    const listData = await listResponse.json();
    
    const availableModel = listData.models?.find((m: any) => 
      m.name.includes('gemini') && m.supportedGenerationMethods?.includes('generateContent')
    );
    const modelName = availableModel ? availableModel.name : 'models/gemini-pro';

    // 2. O Prompt "Alex Hormozi Style"
    const promptText = `
      Act as a world-class Cold Email Copywriter (like Alex Hormozi or Sabri Suby).
      
      TARGET: ${targetName} at ${targetCompany}
      CONTEXT/PAIN POINT: ${context}
      MY OFFER: ${myOffer}
      
      TASK: Write 3 distinct cold emails to get a meeting.
      
      OUTPUT FORMAT: A single JSON object with these keys:
      {
        "personalized": { "subject": "...", "body": "..." }, // Focus on research/compliment
        "pain_focused": { "subject": "...", "body": "..." }, // Focus on their problem
        "short_direct": { "subject": "...", "body": "..." }  // 3 sentences max, casual
      }
      
      RULES:
      - English Only.
      - Keep subject lines short (under 5 words).
      - No "I hope this finds you well".
      - Strict JSON only.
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

    text = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(text);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('❌ SNIPER ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}