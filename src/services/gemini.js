import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const getGeminiResponse = async (prompt) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); 
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};