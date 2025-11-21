import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { resumeText, targetRole } = body;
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

    // 2. O Prompt "Headhunter"
    const promptText = `
      Act as a Senior Executive Recruiter (Headhunter) for top tech companies.
      
      CANDIDATE RESUME: "${resumeText}"
      TARGET ROLE: "${targetRole}"
      
      TASK:
      1. ROAST: Give 3 brutal, honest reasons why this resume would get rejected immediately.
      2. FIX: Rewrite the 3 most important bullet points/sections to be ATS-Optimized, Result-Oriented, and Impressive. Use action verbs and numbers.
      
      OUTPUT FORMAT: A JSON object strictly like this:
      {
        "roast_score": 45, // 0 to 100
        "brutal_feedback": [
          "Reason 1...",
          "Reason 2...",
          "Reason 3..."
        ],
        "fixed_version": [
          { "before": "Original text...", "after": "Rewritten powerful text...", "explanation": "Why this is better" },
          { "before": "...", "after": "...", "explanation": "..." },
          { "before": "...", "after": "...", "explanation": "..." }
        ]
      }
      
      RULES:
      - English Only.
      - Be professional but harsh in the roast.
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
    console.error('❌ RESUME ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}