import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCertificateMessage = async (
  recipient: string,
  senders: string[],
  tone: 'emotional' | 'proud' | 'short'
): Promise<string> => {
  try {
    const prompt = `
      Write a short, deeply touching certificate citation (approx 30-40 words) specifically for International Men's Day.
      Recipient: ${recipient} (Father).
      Senders: ${senders.join(' and ')} (Sons).
      Theme: Recognizing him as a "Great Man", a pillar of strength, and an inspiring role model.
      Tone: ${tone} (Warm, respectful, majestic).
      Focus on character, strength, and love.
      Do not include "Signed by" or dates, just the body text of the certificate.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || "For being our guiding light, our strongest pillar, and the greatest man we know. Your wisdom, integrity, and endless love shape our world.";
  } catch (error) {
    console.error("Error generating message:", error);
    return "For your unwavering strength, endless love, and the incredible example you set for us every single day. You are truly a great man and our hero.";
  }
};