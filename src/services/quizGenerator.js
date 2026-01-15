import { GoogleGenerativeAI } from "@google/generative-ai";

// Cache the model instance if possible, but we need the key first
// We will pass the key from the UI

export const generateQuiz = async (topic, difficulty, apiKey) => {
  if (!apiKey) {
    throw new Error("API Key is required to generate a quiz.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  const prompt = `
    Generate a multiple-choice quiz about "${topic}" with a difficulty level of "${difficulty}".
    Create exactly 5 unique and challenging questions.
    
    Return the response as a valid JSON array of objects. Do not wrap it in markdown code blocks.
    Each object must strictly follow this structure:
    {
      "id": "number",
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctIndex": number (0-3),
      "explanation": "string (brief explanation)"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up potential markdown formatting if the model adds it
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

    const questions = JSON.parse(cleanedText);
    return questions;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate quiz. Please check your API Key and try again.");
  }
};
