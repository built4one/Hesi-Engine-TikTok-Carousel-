import { GoogleGenAI, Type } from "@google/genai";
import { StoryPick, NarrativePackage } from "../types";

const DIRECTOR_MODEL = "gemini-3.1-pro-preview";

const cleanJson = (text: string | undefined): string => {
  if (!text) return "{}";
  // Remove markdown code blocks if present
  let cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    return cleaned.substring(firstBrace, lastBrace + 1);
  }
  return cleaned;
};

// PHASE 1: SCOUT (INTELLIGENT TREND FINDER)
export const scoutViralStories = async (type: 'MAINSTREAM' | 'LESSER_KNOWN' | 'OFF_COURT' | 'CUSTOM', customTopic?: string, autoPick: boolean = false): Promise<StoryPick[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY });
  
  let searchContext = "";
  switch (type) {
    case 'MAINSTREAM':
      searchContext = `Search for: " NBA news OR game highlights OR trades OR injuries " from the last 24 hours. CRITICAL: Find a specific controversy, game-winner, or major stat line from LAST NIGHT'S games.`;
      break;
    case 'LESSER_KNOWN':
      searchContext = `Search for: " NBA role player breakout OR G-League standout OR obscure NBA stats " from the last 48 hours. CRITICAL: Find a player not in the top 20 selling jerseys.`;
      break;
    case 'OFF_COURT':
      searchContext = `Search for: " NBA tunnel fits OR sneaker deal OR player podcast quote " from the last 24 hours. CRITICAL: Find a dramatic quote, a weird outfit, or a business controversy.`;
      break;
    case 'CUSTOM':
      searchContext = `Search for: "${customTopic}" NBA news from the last 48 hours.`;
      break;
  }

  const randomSeed = Math.floor(Math.random() * 1000000);
  const currentTime = new Date().toISOString();
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const currentYear = new Date().getFullYear();
  const numStories = autoPick ? 1 : 3;

  const systemPrompt = `
    MISSION: You are the Editor-in-Chief of 'HesiTween', a viral basketball culture page for TikTok/Reels. 
    TASK: Scout the internet for the top ${numStories} stor${numStories === 1 ? 'y' : 'ies'} matching the provided context.
    
    CRITICAL INSTRUCTION - FACTUAL ACCURACY & TIMELINESS (ENFORCED REQUIRED TOOL USE):
    1. TODAY'S DATE IS: ${currentDate}.
    2. YOU MUST USE THE googleSearch TOOL IMMEDIATELY to search for specific, breaking NBA news from the last 24-48 hours. 
    3. Evaluate the search results. If a story is not from ${currentYear} or involves a player on the wrong team, DO NOT USE IT.
    4. Only pick stories that have strong, highly specific details from the search results. Do not provide a generic summary.
    
    CRITICAL INSTRUCTION - HIGH ENGAGEMENT & RELEVANCE:
    You need to find a story that will get people arguing, laughing, or sharing in the comments right now.
    - Find a hot take from a podcast that aired today.
    - Find an absurd stat line from a game played last night.
    - Find controversy. 
    
    Use this random seed to force a different selection of stories: ${randomSeed}
    Current Time: ${currentTime}
    Dig deep into the search results. DO NOT return the same generic stories. Find the specific "this just happened" angle.
    
    CRITERIA FOR A "HESI" STORY:
    1. HIGH VELOCITY: Everyone is talking about it right now, or about to.
    2. THE "SPIN": Don't just report news. Find the conflict, the hypocrisy, the stats anomaly, or the "main character energy".
    3. VISUAL POTENTIAL: Can we make cool images for this?

    OUTPUT: JSON ONLY.
    
    SCHEMA:
    {
      "stories": [
        {
          "rank": 1,
          "headline": "Short punchy title",
          "category": "The category (e.g., NBA Drama, Sneaker Culture)",
          "aesthetic_style": "A unique visual aesthetic based on the category (e.g., 'Gritty 90s VHS', 'Sleek Neon Cyberpunk', 'High-End Editorial').",
          "one_line_hook": "The sentence that stops the scroll.",
          "hesi_angle": "The unique take. Why we care.",
          "visual_seed": "A quick visual concept (e.g. 'LeBron looking exhausted on a throne').",
          "why_it_hits": ["Reason 1", "Reason 2"],
          "score": { "V": 9, "SP": 8, "total": 17 },
          "timing_window": "12H",
          "sources": []
        }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: DIRECTOR_MODEL,
      contents: `Today is ${currentDate}. Context: ${searchContext}. Find ${numStories} viral stories that fit this specific vibe from the last 48 hours. Use Google Search to verify.`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            stories: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  rank: { type: Type.INTEGER },
                  headline: { type: Type.STRING },
                  category: { type: Type.STRING },
                  aesthetic_style: { type: Type.STRING },
                  one_line_hook: { type: Type.STRING },
                  hesi_angle: { type: Type.STRING },
                  visual_seed: { type: Type.STRING },
                  why_it_hits: { type: Type.ARRAY, items: { type: Type.STRING } },
                  score: {
                    type: Type.OBJECT,
                    properties: {
                      V: { type: Type.INTEGER },
                      SP: { type: Type.INTEGER },
                      total: { type: Type.INTEGER }
                    },
                    required: ["V", "SP", "total"]
                  },
                  timing_window: { type: Type.STRING },
                  sources: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["rank", "headline", "category", "aesthetic_style", "one_line_hook", "hesi_angle", "visual_seed", "why_it_hits", "score", "timing_window"]
              }
            }
          },
          required: ["stories"]
        }
      }
    });

    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const groundingUrls = groundingChunks.map(c => c.web?.uri).filter((u): u is string => !!u);

    const jsonString = cleanJson(text);
    let data;
    try {
      data = JSON.parse(jsonString);
    } catch (e) {
      throw new Error("Model response was not valid JSON.");
    }
    
    let stories = (data as any).stories || [];
    
    if (stories.length > 0 && groundingUrls.length > 0) {
      stories.forEach((s: any) => {
          if (!s.sources || s.sources.length === 0) {
            s.sources = groundingUrls.slice(0, 2);
          }
      });
    }
    
    return stories.slice(0, 3);
  } catch (e: any) {
    console.error("Scout Error:", e);
    throw new Error(`Scout failed: ${e.message}`);
  }
};

// PHASE 2: COPY ENGINE (TIKTOK SCRIPT)
export const runCopyEngine = async (story: StoryPick): Promise<NarrativePackage> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || process.env.GEMINI_API_KEY });

  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const currentYear = new Date().getFullYear();

  const systemPrompt = `
    ROLE: HesiTween Senior Writer.
    TASK: Write a viral TikTok/Instagram Reel script package for: "${story.headline}".
    ANGLE: ${story.hesi_angle}.

    CRITICAL INSTRUCTION - FACTUAL ACCURACY:
    1. TODAY'S DATE IS: ${currentDate}. You MUST use Google Search to verify ALL stats, dates, game results, and quotes before including them.
    2. DO NOT hallucinate or guess any data points. If you cannot verify a stat for ${currentYear}, do not use it.
    3. Ensure all information is up-to-date as of today. Check what team the player is CURRENTLY on in ${currentYear}. Do not use outdated info from previous years.
    4. You MUST use the googleSearch tool to fetch the latest news. Do not rely on your training data.

    TONE:
    - Smart, Insider, slightly arrogant but backed by facts.
    - Use terms like "mid-range specialist", "gravity", "aura", "bag", "efficiency merchant".
    - Short paragraphs. Punchy.

    REQUIREMENTS:
    1. COPY_FINAL: A 150-200 word script for the caption or voiceover reading.
    2. ON_SCREEN_TEXT: Two text overlays for the 2 visual frames.
       - Slide 1 (s1): The Hook. Extremely short (1-5 words), punchy title.
       - Slide 2 (s2): The Infographic Insight. In-depth details, stats, or context that tells the whole story without needing the caption. Format it like a detailed infographic text block (20-40 words). Use bullet points, percentages, or clear data points. ALL STATS MUST BE VERIFIED FOR ${currentYear}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: DIRECTOR_MODEL,
      contents: `Today is ${currentDate}. Generate Package for: ${story.headline}. Verify all stats using Google Search. Search for the exact player and the exact game to ensure accuracy.`,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            copy_final: { type: Type.STRING },
            captions: {
              type: Type.OBJECT,
              properties: {
                A: { type: Type.STRING },
                B: { type: Type.STRING }
              },
              required: ["A", "B"]
            },
            on_screen_text: {
              type: Type.OBJECT,
              properties: {
                s1: { type: Type.STRING },
                s2: { type: Type.STRING }
              },
              required: ["s1", "s2"]
            },
            hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
            cta: { type: Type.STRING },
            narrative_beats: {
              type: Type.OBJECT,
              properties: {
                hook: { type: Type.STRING },
                moment: { type: Type.STRING }
              },
              required: ["hook", "moment"]
            }
          },
          required: ["title", "copy_final", "captions", "on_screen_text", "hashtags", "cta", "narrative_beats"]
        }
      }
    });

    const parsed = JSON.parse(cleanJson(response.text));

    return {
      title: parsed.title || story.headline,
      copy_final: parsed.copy_final || "Error generating copy.",
      captions: parsed.captions || { A: "Check this.", B: "Wild." },
      on_screen_text: parsed.on_screen_text || { s1: "LOOK", s2: "AT THIS IN-DEPTH DETAIL" },
      hashtags: parsed.hashtags || ["#nba", "#hoops"],
      cta: parsed.cta || "Follow for more.",
      narrative_beats: parsed.narrative_beats || { hook: "Intro", moment: "Action" }
    };

  } catch (e: any) {
    console.error("Copy Engine Error:", e);
    throw new Error(`Copy Engine failed: ${e.message}`);
  }
};