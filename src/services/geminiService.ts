import { GoogleGenAI, Type } from "@google/genai";
import { RiskProfile, Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getInvestmentRecommendations(profile: RiskProfile): Promise<Recommendation[]> {
  const prompt = `
    As an expert financial advisor, provide 3-5 specific investment recommendations for the following user profile:
    Age: ${profile.age}
    Income: $${profile.income}
    Goals: ${profile.goals}
    Risk Tolerance: ${profile.risk_tolerance}
    
    Return the recommendations in JSON format as an array of objects with 'asset', 'type', and 'reason' fields.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              asset: { type: Type.STRING },
              type: { type: Type.STRING },
              reason: { type: Type.STRING },
            },
            required: ["asset", "type", "reason"],
          },
        },
      },
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error getting recommendations:", error);
    return [
      { asset: "S&P 500 Index Fund", type: "Equity", reason: "Broad market exposure with low fees." },
      { asset: "Total Bond Market ETF", type: "Fixed Income", reason: "Stability and income generation." }
    ];
  }
}
