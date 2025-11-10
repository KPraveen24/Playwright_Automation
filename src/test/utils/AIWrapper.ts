import { ai } from '@zerostep/playwright';
import { getAIConfig } from './AIConfig';

/**
 * Wrapper for calling the AI. Use the env var USE_REAL_AI to toggle real calls.
 * - If USE_REAL_AI === 'true' will call the real `ai` function.
 * - Otherwise returns a deterministic stubbed response which lets tests run offline.
 */
export async function runAI(prompt: string): Promise<unknown> {
  const useReal = process.env.USE_REAL_AI === 'true';
  if (!useReal) {
    console.warn('USE_REAL_AI not enabled, returning stubbed AI response for prompt:', prompt);
    // Provide a sensible default for the prompts we use in tests.
    if (/EIP\s*4\.0/i.test(prompt)) return 'EIP 4.0';
    return `MOCK_RESPONSE for: ${prompt}`;
  }

  try {
    return await ai(prompt, getAIConfig());
  } catch (err) {
    // Re-throw so calling code can handle/log as needed
    throw err;
  }
}
