import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const polishTweet = async (text: string): Promise<string> => {
  if (!apiKey) {
    console.error("API Key missing");
    return text;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a social media expert. Rewrite the following tweet to be more engaging, concise, and professional, while maintaining the original meaning. Return ONLY the rewritten text. Tweet: "${text}"`,
    });
    
    return response.text?.trim() || text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return text;
  }
};

export const generateBio = async (name: string, interests: string): Promise<string> => {
    if (!apiKey) return '';
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `Write a short, punchy social media bio (max 160 chars) for a user named ${name} who is interested in ${interests}. Return only the bio text.`,
        });
        return response.text?.trim() || '';
    } catch (e) {
        console.error(e);
        return '';
    }
}
