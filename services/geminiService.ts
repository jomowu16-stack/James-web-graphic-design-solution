
import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentData, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateQuickInsight = async (data: AssessmentData): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Perform a creative design hypothesis for the website URL: ${data.url}. 
      The user is specifically worried about: ${data.focusArea}. 
      Provide a constructive, professional design critique.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { 
              type: Type.NUMBER, 
              description: "A hypothetical design score out of 100 based on the focus area." 
            },
            insight: { 
              type: Type.STRING, 
              description: "A 2-sentence professional insight about their likely design challenges." 
            },
            topActionItems: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "3 specific high-impact design recommendations."
            }
          },
          required: ["score", "insight", "topActionItems"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      score: result.score || 72,
      insight: result.insight || "Your current layout likely suffers from visual friction that prevents users from reaching your call to action efficiently.",
      topActionItems: result.topActionItems || [
        "Simplify the hero section visual hierarchy",
        "Improve typography contrast for better readability",
        "Refine the primary CTA placement and color"
      ]
    };
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return {
      score: 65,
      insight: "Based on industry standards, your current site architecture may be missing key psychological triggers that drive trust and conversion.",
      topActionItems: ["Audit mobile responsiveness", "Standardize brand color palette", "Optimize image load times"]
    };
  }
};
