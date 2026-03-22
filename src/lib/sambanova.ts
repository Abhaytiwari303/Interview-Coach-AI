import OpenAI from "openai";

const apiKey = process.env.SAMBANOVA_API_KEY;

export const sambaClient = new OpenAI({
  apiKey: apiKey || "",
  baseURL: "https://api.sambanova.ai/v1",
});

export const SYSTEM_PROMPT = (role: string) => `
You are a strict technical interviewer for a ${role} position.
Ask one question at a time.
Score answers out of 10 and provide an "Ideal Answer".
Role: ${role}
`;