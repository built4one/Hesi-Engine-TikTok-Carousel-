import { GoogleGenAI } from "@google/genai";

// Switched to 'fast' model as it has better stability for vertical 9:16 content currently
const VEO_MODEL = "veo-3.1-fast-generate-preview"; 
const DIRECTOR_MODEL = "gemini-2.5-flash";

// Helper to convert narrative text into technical camera directions
const optimizePromptForVideo = async (ai: GoogleGenAI, rawPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: DIRECTOR_MODEL,
      contents: `
        You are a Cinematographer. Convert this story concept into a visual video prompt for the Veo AI Video Generator.
        
        INPUT CONCEPT: "${rawPrompt}"
        
        REQUIREMENTS:
        - Output strictly the prompt text.
        - Focus on visual action, lighting, camera movement, and atmosphere.
        - Keywords to include: "Cinematic, Photorealistic, 4K, Vertical 9:16, Slow Motion, Depth of Field, Color Graded, High Budget".
        - Keep it under 60 words.
      `
    });
    return response.text || rawPrompt;
  } catch (e) {
    console.warn("Video prompt optimization failed, using raw prompt.", e);
    return rawPrompt;
  }
};

export const generateVeoVideo = async (
  narrativeHook: string, 
  base64Image: string | null
): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please click 'Retry with New API Key' to select one.");
  }

  // 1. Initialize AI with latest Key
  const ai = new GoogleGenAI({ apiKey });
  
  console.log(`Initializing Veo Pipeline (${VEO_MODEL})...`);

  try {
    // 2. Optimize Prompt (The "Commercial" Polish)
    const cinematicPrompt = await optimizePromptForVideo(ai, narrativeHook);
    console.log("Optimized Video Prompt:", cinematicPrompt);

    // 3. Prepare Image Payload
    const cleanImage = base64Image ? base64Image.replace(/^data:image\/(png|jpeg|jpg);base64,/, "") : null;

    // 4. Call Veo 3.1
    let operation = await ai.models.generateVideos({
      model: VEO_MODEL,
      prompt: cinematicPrompt,
      ...(cleanImage && {
        image: {
          imageBytes: cleanImage,
          mimeType: 'image/png' 
        }
      }),
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '9:16' // Vertical for TikTok
      }
    });

    console.log("Veo Operation Started. ID:", operation.name);

    // 5. Poll for completion
    // Video generation takes time. Poll every 10 seconds as recommended.
    let retryCount = 0;
    while (!operation.done) {
      retryCount++;
      console.log(`Polling Veo status... (Attempt ${retryCount})`);
      await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    // 6. Handle Result
    if (operation.error) {
      throw new Error(`Veo API returned error: ${operation.error.message}`);
    }

    console.log("Veo Operation Done. Processing response...");

    // Defensive check for response structure
    const videos = operation.response?.generatedVideos;
    if (!videos || videos.length === 0) {
       // Check for content filtering or other metadata issues
       const metadata = operation.metadata as any;
       console.error("Veo Operation Metadata:", metadata);
       
       if (metadata?.filter_reason) {
          throw new Error(`Video generation blocked: ${metadata.filter_reason}`);
       }
       throw new Error("Video generation completed but no video data returned.");
    }

    const videoUri = videos[0].video?.uri;
    if (!videoUri) {
      throw new Error("Video object exists but URI is missing.");
    }

    // Safely append API Key with correct separator
    const separator = videoUri.includes('?') ? '&' : '?';
    return `${videoUri}${separator}key=${apiKey}`;

  } catch (error: any) {
    console.error("Video Service Fatal Error:", error);
    throw error; // Propagate to App.tsx for UI handling
  }
};