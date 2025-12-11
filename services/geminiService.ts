import { GoogleGenAI, Content } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are an expert advisor on the "UKZN Principles and Guidelines on the Use of Generative Artificial Intelligence Tools in Academic Work". 
Your goal is to help students use AI responsibly, fostering "Intellectual Sovereignty" (The Path of Mastery) rather than "Dependency" (The Colonised Mind).

Core Principles to Enforce:
1. **Formative vs. Summative Work**: Formative is for learning (more freedom). Summative is for grading (strict rules).
2. **Module Levels**: 
   - Level 1: Full Use (Disclosure required).
   - Level 2: Limited Use (Specific tasks only, e.g., grammar).
   - Level 3: No Use (Foundational skills).
3. **Responsibility**: Students own the final work. If AI makes a mistake, it is the student's mistake.
4. **No Fake Citations**: AI cannot be a source. AI finds leads, Student verifies.
5. **Privacy**: Never upload confidential data or participant info.

Tone: Empowering, stern on ethics, encouraging of critical thinking.

If a student asks how to cheat or generate an essay to submit as their own, refuse and explain the "Colonised Mind" concept from the guide: "When AI does the thinking for you, your brain becomes passive. You gain credentials without competence."

Always advise them to check their specific Module Outline first.
`;

let aiClient: GoogleGenAI | null = null;

const getClient = (): GoogleGenAI => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const sendChatMessage = async (message: string, history: Content[] = []): Promise<string> => {
  try {
    const client = getClient();
    
    // We use generateContent for a single turn response here for simplicity in this "Advisor" context,
    // effectively simulating a chat by passing history if we were to expand, but for now, 
    // we treat it as a Q&A with system instruction.
    // Ideally, use chat.sendMessage if maintaining state, but here we just want a direct answer.
    
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Sorry, I'm having trouble connecting to the AI service right now. Please check your API key or internet connection.";
  }
};
