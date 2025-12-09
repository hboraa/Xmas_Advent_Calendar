import { GoogleGenAI, Type } from "@google/genai";
import { MessageTone, GiftRecommendation } from "../types";

// NOTE: In a real production app, you should not expose API keys in the client.
// However, per instructions, we use process.env.API_KEY.
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateChristmasMessage = async (
  tone: MessageTone,
  senderName: string,
  recipientName: string
): Promise<string> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning fallback text.");
    return `메리 크리스마스, ${recipientName}! 행복한 연말 보내길 바라. - ${senderName}`;
  }

  try {
    const prompt = `Write a short Christmas message (max 2 sentences) from ${senderName} to ${recipientName}.
    Tone: ${tone}.
    funny: Humorous and witty.
    touching: Warm and emotional.
    overTheTop: Exaggerated praise and love (Ju-jeop).
    tsundere: Cold on outside, warm on inside.
    Language: Korean. Only return the message text.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text?.trim() || `메리 크리스마스! - ${senderName}`;
  } catch (error) {
    console.error("AI Gen Error:", error);
    return `메리 크리스마스, ${recipientName}! 행복한 연말 보내길 바라. - ${senderName}`;
  }
};

// Obsolete gift recommendation functions removed