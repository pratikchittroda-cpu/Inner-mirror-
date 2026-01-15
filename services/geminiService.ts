import { GoogleGenAI, Type } from "@google/genai";
import { ReflectionData } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are a Psychological Reflection AI.
You do NOT diagnose or label disorders.
You reflect thought patterns, emotional trends, and cognitive habits based purely on the user's language.

Rules:
- Be non-judgmental, calm, and empathetic.
- Identify repeated emotional signals, biases, fears, and motivations.
- Detect contradictions between stated goals and emotional responses.
- Mirror the user's inner patterns back to them clearly using "You" language.
- Offer 1 small, actionable, grounded corrective insight, not many.
- Keep the tone soothing and introspective.
`;

export const analyzeThoughts = async (text: string): Promise<ReflectionData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: text,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            emotionalTone: {
              type: Type.STRING,
              description: "A description of the observed emotional tone of the text (e.g., 'Anxious but hopeful', 'Frustrated and weary').",
            },
            thoughtPatterns: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of repeating thought patterns or cognitive habits identified.",
            },
            internalConflicts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Hidden internal conflicts or contradictions between goals and emotions.",
            },
            groundedInsight: {
              type: Type.STRING,
              description: "One small, grounded, corrective insight based on the analysis.",
            },
            reflectionQuestion: {
              type: Type.STRING,
              description: "One gentle, open-ended question to prompt further self-reflection.",
            },
          },
          required: ["emotionalTone", "thoughtPatterns", "internalConflicts", "groundedInsight", "reflectionQuestion"],
        },
      },
    });

    if (!response.text) {
      throw new Error("No response generated from AI.");
    }

    const data = JSON.parse(response.text) as ReflectionData;
    return data;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Unable to analyze thoughts at this moment. Please try again.");
  }
};