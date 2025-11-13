import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = process.env.GEMINI_API_KEY || 'demo-key';

let genAI: GoogleGenerativeAI | null = null;

try {
  genAI = new GoogleGenerativeAI(API_KEY);
} catch (error) {
  console.warn('Gemini AI not initialized, using fallback mode:', error);
}

export async function analyzeJournalEntry(entryText: string): Promise<string> {
  if (!genAI) {
    // Fallback response when AI is not available
    return "Thank you for sharing your thoughts. Take a moment to reflect on what you've written. Consider how you feel right now and what insights this brings to your journey.";
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const prompt = `As a compassionate mental wellness companion, please provide a thoughtful, supportive reflection on this journal entry. Keep it brief (2-3 sentences), positive, and encouraging: "${entryText}"`;
    
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.warn('Error getting AI reflection:', error);
    return "Thank you for sharing your thoughts. Your journey of self-reflection is valuable and each entry helps you grow stronger.";
  }
}

export async function getChatResponse(message: string, chatHistory: string[]): Promise<string> {
  if (!genAI) {
    // Fallback responses when AI is not available
    const responses = [
      "I understand how you feel. Remember that it's okay to have difficult days. You're doing great by taking time to reflect.",
      "Thank you for sharing that with me. Every feeling is valid, and I'm here to support you through this journey.",
      "That's a great point. Self-reflection takes courage, and I'm proud of you for taking this time for yourself.",
      "I hear you. Sometimes the best thing we can do is simply acknowledge our feelings without judgment. You're being very brave.",
      "Your thoughts matter. Take a deep breath and remember that you're stronger than you think. How can I help support you today?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const context = chatHistory.slice(-5).join('\n');
    const prompt = `You are Lehsa, a compassionate AI mental wellness companion. Provide a supportive, brief (1-2 sentences) response to this message, maintaining a warm and understanding tone. Previous conversation context: ${context}`;
    
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.warn('Error getting chat response:', error);
    return "I'm here to listen and support you. Sometimes the best healing comes from simply being heard. How are you feeling right now?";
  }
}