import { groqJSON } from './groq';
import { geminiJSON } from './gemini';
import { openrouterJSONWithRetry } from './openrouter';

/**
 * Executes JSON generation with Groq as the PRIMARY (main) engine.
 * Falls back to Google Gemini, then OpenRouter.
 */
export async function generateJSONWithFallback<T>(prompt: string, systemInstruction?: string): Promise<T> {
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey && !groqKey.includes('your_')) {
    try {
      return await groqJSON<T>(prompt, systemInstruction);
    } catch (groqErr: any) {
      console.warn('[AI] Groq primary generation failed, falling back to Gemini:', groqErr.message);
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey && !geminiKey.includes('your_')) {
    try {
      return await geminiJSON<T>(prompt, systemInstruction);
    } catch (geminiErr: any) {
      console.warn('[AI] Gemini fallback failed, falling back to OpenRouter:', geminiErr.message);
    }
  }

  return await openrouterJSONWithRetry<T>(prompt, systemInstruction, 1);
}
