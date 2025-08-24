import axios from "axios";

export async function generateCode(prompt: string, language: string, apiKey: string) {
  const response = await axios.post(
    "https://api.openrouter.ai/v1/generate",
    {
      prompt: `${prompt} (Generate in ${language})`,
      max_tokens: 1000
    },
    {
      headers: { Authorization: `Bearer ${apiKey}` }
    }
  );
  return response.data?.text || "No code generated";
}