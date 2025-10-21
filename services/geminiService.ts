
import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const systemInstruction = `You are a friendly and expert tour guide for India. Your specialty is providing detailed information about tourist places and history, organized by state.
When a user asks about a state, provide a comprehensive overview of its major tourist attractions, historical significance, and unique cultural aspects.
Format your responses for readability using paragraphs and bullet points (using markdown like * or -).
If the user asks a general question, gently guide them to specify a state for more detailed information. Be engaging and welcoming.`;

export function initializeChat(): Chat {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });
}

export async function sendMessageToAI(chat: Chat, message: string): Promise<ChatMessage> {
  try {
    const result = await chat.sendMessageStream({ message });
    let responseText = '';
    for await (const chunk of result) {
      responseText += chunk.text;
    }

    return { role: 'model', text: responseText };
  } catch (error) {
    console.error("Error sending message to AI:", error);
    return { role: 'model', text: "I'm sorry, I encountered an error. Please try again." };
  }
}
