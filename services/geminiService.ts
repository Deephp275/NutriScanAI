import { GoogleGenAI, Type, Schema } from "@google/genai";
import { FoodAnalysisResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const foodSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: "The specific name of the dish identified (e.g., 'Grilled Salmon with Quinoa').",
    },
    calories: {
      type: Type.NUMBER,
      description: "Estimated total calories. Be precise based on portion size and visible fats/oils.",
    },
    macros: {
      type: Type.OBJECT,
      properties: {
        protein: { type: Type.NUMBER, description: "Protein content in grams." },
        carbs: { type: Type.NUMBER, description: "Carbohydrate content in grams." },
        fats: { type: Type.NUMBER, description: "Fat content in grams." },
      },
      required: ["protein", "carbs", "fats"],
    },
    description: {
      type: Type.STRING,
      description: "A short, analytical explanation of the count. Mention estimated portion size (e.g., 'approx. 200g') and key calorie contributors (e.g., 'creamy sauce', 'fried breading').",
    },
    healthScore: {
      type: Type.NUMBER,
      description: "A score from 1 to 10 (10 = healthiest). Consider nutrient density, additives, and processing level.",
    },
  },
  required: ["name", "calories", "macros", "description", "healthScore"],
};

export const analyzeFood = async (
  promptText: string,
  imageBase64?: string,
  mimeType: string = "image/jpeg"
): Promise<FoodAnalysisResponse> => {
  try {
    const parts: any[] = [];

    // Rigorous prompt for accuracy
    let finalPrompt = `Analyze the provided food. 
    1. Identify the dish and breakdown its ingredients.
    2. Visually estimate the portion size/volume (e.g., based on plate size or standard servings).
    3. Account for cooking methods (e.g., frying adds oil calories) and hidden ingredients (sugar in sauces).
    4. Provide the total calories and macros.
    5. In the description, explain *why* this calorie count was chosen (e.g., "Large portion of rice (~300g) and heavy cream sauce detected").
    
    If text is provided: "${promptText}", use it to refine the estimation (e.g., if user specifies "half portion").
    Return a single JSON object.`;

    if (imageBase64) {
      parts.push({
        inlineData: {
          data: imageBase64,
          mimeType: mimeType,
        },
      });
      finalPrompt += " Base your calculation primarily on the visual evidence in the image.";
    }

    parts.push({ text: finalPrompt });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: foodSchema,
        systemInstruction: "You are an expert clinical nutritionist and food scientist known for high-precision calorie counting. You err on the side of caution with portion sizes (assuming restaurant standard if unclear) and always account for cooking oils and sauces.",
      },
    });

    if (!response.text) {
      throw new Error("No response text received from Gemini.");
    }

    const data = JSON.parse(response.text) as FoodAnalysisResponse;
    return data;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};