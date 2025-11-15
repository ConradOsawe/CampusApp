import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: apiKey! });

export async function generateDescriptionForTitle(itemTitle: string): Promise<string> {
  if (!apiKey) {
      throw new Error("Gemini API key is not configured.");
  }

  const prompt = `Write a brief, appealing, and friendly marketplace description for a student selling this item on a campus marketplace app called 'CampusXchange'. The item is: "${itemTitle}". Keep it under 40 words. Don't use hashtags.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    const text = response.text.trim();
    // Basic cleanup
    return text.replace(/^"|"$/g, ''); // Remove start/end quotes
  } catch (error) {
    console.error("Error generating description with Gemini:", error);
    throw new Error("Failed to generate description.");
  }
}

export async function generateChatReply(itemTitle: string, userMessage: string): Promise<string> {
  if (!apiKey) {
    throw new Error("Gemini API key is not configured.");
  }

  const prompt = `You are a friendly student seller on 'CampusXchange', a marketplace app for college students. You are selling: "${itemTitle}". A potential buyer just messaged you.
  
  Buyer's message: "${userMessage}"
  
  Your task is to write a brief, friendly, and helpful reply. Keep it casual, like you're talking to a fellow student. Don't sound like a corporate bot. Keep it under 3 sentences.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating chat reply with Gemini:", error);
    throw new Error("Failed to generate chat reply.");
  }
}