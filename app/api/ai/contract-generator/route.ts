import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // NOVOS CAMPOS RECEBIDOS: providerAddress, clientAddress, date
    const { clientName, clientAddress, providerName, providerAddress, serviceDetails, paymentAmount, deadline, date } = body;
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

    // 2. O Prompt "Advogado" (Agora com dados completos)
    const promptText = `
      Act as a Senior Corporate Lawyer.
      Create a water-tight Freelance Service Agreement based on these details:
      
      - Date: ${date}
      - Service Provider: ${providerName} (Address: ${providerAddress})
      - Client: ${clientName} (Address: ${clientAddress})
      - Services: ${serviceDetails}
      - Payment: ${paymentAmount}
      - Deadline/Term: ${deadline}
      
      OUTPUT FORMAT: A JSON object structured exactly like this:
      {
        "title": "SERVICE AGREEMENT",
        "introduction": "This Agreement is made on ${date} between ${clientName} located at ${clientAddress} ('Client') and ${providerName} located at ${providerAddress} ('Provider').",
        "clauses": [
          { "title": "1. Scope of Work", "content": "..." },
          { "title": "2. Compensation", "content": "..." },
          { "title": "3. Timeline", "content": "..." },
          { "title": "4. Confidentiality", "content": "..." },
          { "title": "5. Intellectual Property", "content": "..." },
          { "title": "6. Termination", "content": "..." }
        ],
        "signatures": "IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first above written."
      }
      
      RULES:
      - English Only (Professional Legal English).
      - Do NOT use placeholders like [Date] or [Address]. Use the provided data.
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
    console.error('❌ CONTRACT ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}