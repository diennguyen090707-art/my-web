import { GoogleGenAI } from "@google/genai";
import { Listing } from "../types";

// NOTE: In a real app, do not expose API_KEY on frontend. Use a proxy backend.
// This is for demonstration purposes as requested.
const API_KEY = process.env.API_KEY || ''; 

let ai: GoogleGenAI | null = null;

if (API_KEY) {
    ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const analyzeItemPrice = async (item: Listing): Promise<string> => {
  if (!ai) return "AI Service not configured (Missing API Key).";

  try {
    const prompt = `
      As an expert game asset trader, analyze this listing:
      Game: ${item.game}
      Item: ${item.itemName}
      Price: ${item.price.toLocaleString('vi-VN')} VND
      Float/Rank: ${item.float || item.rank || 'N/A'}
      
      Is this a good deal compared to current market trends? 
      Keep the answer short (under 50 words) and advice focused on value.
      Do not mention you are an AI. Just give trading advice.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview', // Using flash for speed
      contents: prompt,
    });

    return response.text || "Could not analyze at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Market analysis temporarily unavailable.";
  }
};