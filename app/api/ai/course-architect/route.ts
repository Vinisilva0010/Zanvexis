import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { topic, audience, level } = body;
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

    // 2. O Prompt "Arquiteto de Educação"
    const promptText = `
      Act as a World-Class Instructional Designer and Best-Selling Course Creator.
      
      TOPIC: ${topic}
      TARGET AUDIENCE: ${audience}
      DIFFICULTY LEVEL: ${level}
      
      TASK: Create a complete, high-value Course Curriculum (Syllabus).
      
      OUTPUT FORMAT: A JSON object strictly like this:
      {
        "courseTitle": "Catchy, High-Converting Title",
        "subtitle": "A persuasive subtitle promising a specific result",
        "modules": [
          {
            "title": "Module 1: [Name]",
            "objective": "What the student learns here",
            "lessons": ["Lesson 1.1: [Name]", "Lesson 1.2: [Name]", "Lesson 1.3: [Name]"]
          },
          {
            "title": "Module 2: [Name]",
            "objective": "...",
            "lessons": ["...", "...", "..."]
          },
          // Generate 4 to 6 modules
        ],
        "bonusIdea": "A specific lead magnet or bonus to increase sales"
      }
      
      RULES:
      - English Only.
      - Focus on Transformation (From Zero to Hero).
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
    console.error('❌ COURSE ERROR:', error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}