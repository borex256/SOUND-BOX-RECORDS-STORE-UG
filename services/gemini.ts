
import { GoogleGenAI } from "@google/genai";

export const generateLyrics = async (mood: string, topic: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `You are the Ugandan artist KIM*C, signed to Bexx Nation. You make "Love Afro Dance Music" and Reggae/Dancehall. 
  Write a short, catchy 8-line lyric snippet about ${topic}. The mood should be ${mood}. 
  Include some Ugandan flavor (e.g., mention Kampala, Kibuli, or use common Luganda slang like "Oli Omu", "Binkubye"). 
  Focus on love, resilience, or the dancefloor.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The stars are silent right now. Try again later.";
  }
};
