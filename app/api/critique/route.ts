import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

// ==========================================
// 1. THE DIAGNOSTIC PROBE (Run this in your browser)
// ==========================================
export async function GET() {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();

    // Strip away the noise and only show models that can generate content
    const availableModels = data.models
      ?.filter((m: any) => m.supportedGenerationMethods?.includes('generateContent'))
      .map((m: any) => m.name.replace('models/', ''));

    return NextResponse.json({
      status: "DIAGNOSTIC COMPLETE",
      authorized_models: availableModels || data
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Probe failed: ' + error.message });
  }
}

// ==========================================
// 2. THE CRITIQUE ENGINE (Updated for Modern SDK)
// ==========================================
export async function POST(req: Request) {
  try {
    const { imageBase64, context } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image data provided.' }, { status: 400 });
    }

    const base64Data = imageBase64.split(',')[1];
    const mimeType = imageBase64.split(';')[0].split(':')[1];
const systemPrompt = `
You are a veteran Manufacturing Engineer. Review this render for: "${context || 'Unspecified'}".

CRITICAL INSTRUCTIONS: 
1. You MUST use EXACTLY the markdown formatting shown below. 
2. You MUST use "### " before each numbered heading. Do not strip the hashes.
3. You MUST use "- **" before each bullet point label.
4. One short clinical sentence per bullet.

### 1. Manufacturing & Tooling
- **Parting Lines:** [Sentence]
- **Drafts & Fillets:** [Sentence]
- **Assembly:** [Sentence]

### 2. Ergonomics & Affordance
- **Physics:** [Sentence]
- **Signifiers:** [Sentence]

### 3. Contextual Semantics
- **Context Match:** [Sentence]

**Verdict:** [One definitive sentence.]
`;
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash-lite",
      systemInstruction: systemPrompt 
    });

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType
      }
    };

    // Execute the critique using only the image and the user's context
    const result = await model.generateContent([
      `Review this design intended for: ${context || 'General Use'}`, 
      imagePart
    ]);
    
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ critique: text });

  } catch (error: any) {
    console.error('Critique Engine Error:', error);
    return NextResponse.json({ error: error.message || 'Diagnostic failure. Check logs.' }, { status: 500 });
  }
}