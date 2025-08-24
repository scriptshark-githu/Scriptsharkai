import type { NextApiRequest, NextApiResponse } from "next";
import { generateCode } from "../../lib/aiClient";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  const { prompt, language } = req.body;
  if (!prompt || !language) return res.status(400).json({ error: "Missing prompt or language" });

  try {
    const code = await generateCode(prompt, language, process.env.OPENROUTER_KEY!);
    res.status(200).json({ code });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}