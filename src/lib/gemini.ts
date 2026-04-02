import { GoogleGenerativeAI } from "@google/generative-ai";

// TODO: Replace with the user's Gemini API Key or fetch from env
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "YOUR_GEMINI_API_KEY";

const genAI = new GoogleGenerativeAI(API_KEY);

export const getGeminiModel = () => {
  return genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); // Using latest generative model
};

export const summarizeText = async (text: string) => {
  const model = getGeminiModel();
  const prompt = `Please provide a concise and detailed summary of the following text:\n\n${text}`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};

export const deepResearch = async (query: string) => {
  const model = getGeminiModel();
  const prompt = `You are a Deep Research AI assistant. Please provide a highly detailed, comprehensive, and well-structured research report on the following topic:\n\n${query}`;
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};
