import { GoogleGenAI } from "@google/genai";

const IMAGE_MODEL = "gemini-3.1-flash-image-preview";

interface HesiVisualParams {
  role: 'HOOK' | 'MOMENT';
  visualDescription: string;
  bakedText: string;
  aestheticStyle: string;
}

export const generateHesiVisual = async (params: HesiVisualParams): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY });

  // THE HESI FORMULA: 
  // We use the story's aesthetic style to give each category a unique vibe,
  // while maintaining high-end editorial quality.
  
  const MASTER_STYLE = `
    STYLE: ${params.aestheticStyle || 'Contemporary Sports Editorial / High-End Streetwear Photography'}.
    QUALITY: High saturation, high contrast, dramatic lighting, sharp focus on subject.
    COMPOSITION: Vertical 9:16. Dynamic angles.
  `;

  // We construct a prompt that forces the model to blend the specific subject with our Master Style.
  const prompt = `
    Create a stunning vertical image.
    
    SUBJECT: ${params.visualDescription}
    
    ${MASTER_STYLE}

    MANDATORY TEXT INTEGRATION: 
    The text "${params.bakedText}" MUST be integrated into the image as a bold graphic overlay.
    
    ${params.role === 'HOOK' ? 
      'This is the TITLE SLIDE. The text should be massive, central, and act as a punchy hook. Use a bold, heavy sans-serif font.' : 
      'This is the INFOGRAPHIC SLIDE. The text is detailed and provides in-depth context. It MUST be formatted like a sleek data-card, digital display, or editorial magazine layout within the image. Use clean typography, possibly with bullet points or distinct data sections. ENSURE ALL TEXT IS SHARP, LEGIBLE, AND HIGH-CONTRAST.'
    }

    CRITICAL TIKTOK SAFE ZONE RULES:
    - DO NOT place any text in the bottom 30% of the image (this is where the TikTok caption and username go).
    - DO NOT place any text on the extreme right edge (this is where the TikTok like/comment buttons go).
    - Keep all important text and subjects centered and within the middle 50% of the vertical space.

    NO CARTOONS. NO 3D RENDER LOOK. MUST LOOK LIKE A PHOTOGRAPH OR HIGH-END DIGITAL ART.
    ULTRA-HIGH DEFINITION 4K. CRYSTAL CLEAR DETAILS. PROFESSIONAL LIGHTING.
  `;

  console.log(`[HesiVisual] Generating ${params.role}...`);

  try {
    const response = await ai.models.generateContent({
      model: IMAGE_MODEL,
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "9:16",
          imageSize: "4K"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    
    throw new Error("No image data found in response");
  } catch (error) {
    console.error(`Hesi Visual Generation Failed [${params.role}]:`, error);
    throw error;
  }
};