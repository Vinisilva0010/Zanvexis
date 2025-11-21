import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { newsText } = body;
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) return NextResponse.json({ error: 'API Key missing' }, { status: 500 });

    // 1. Auto-Detect Model (Lógica Blindada)
    const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
    const listResponse = await fetch(listUrl);
    const listData = await listResponse.json();
    
    const availableModel = listData.models?.find((m: any) => 
      m.name.includes('gemini') && m.supportedGenerationMethods?.includes('generateContent')
    );
    const modelName = availableModel ? availableModel.name : 'models/gemini-pro';

    // 2. O Prompt "Wall Street Analyst"
    const promptText = `
      Act as a Senior Financial Analyst and Sentiment Algorithm.
      Analyze the following news text/headline for market impact:
      
      "${newsText}"
      
      OUTPUT FORMAT: A JSON object strictly like this:
      {
        "score": 75, // Number between -100 (Extreme Fear/Bearish) and 100 (Extreme Greed/Bullish). 0 is Neutral.
        "label": "BULLISH", // "BULLISH", "BEARISH", or "NEUTRAL"
        "impact_level": "HIGH", // "LOW", "MEDIUM", or "HIGH"
        "reasoning": "A short, sharp analysis of why this moves the market.",
        "key_points": ["Point 1", "Point 2", "Point 3"]
      }
      
      RULES:
      - English Only.
      - Be objective and data-driven.
      - Strict JSON only. No markdown.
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
    console.error('❌ ORACLE ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}