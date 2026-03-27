import { GoogleGenAI } from "@google/genai";
import OpenAI from "openai";
import Anthropic from "@anthropic-ai/sdk";

type Provider = 'gemini' | 'openai' | 'anthropic';

 class LLMFactory {
  static async chat(
    provider: Provider,
    prompt: string,
    context: string
  ): Promise<string> {
    const fullPrompt = `Context:\n${context}\n\nUser Query: ${prompt}`;

    switch (provider) {
      case 'gemini': {
        const client = new GoogleGenAI({
          apiKey: process.env.GEMINI_API_KEY!,
        });

        const res = await client.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: fullPrompt,
        });

        return res.text ?? "";
      }

      case 'openai': {
        const client = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY!,
        });

        const res = await client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: context },
            { role: "user", content: prompt },
          ],
        });

        return res.choices[0]?.message?.content ?? "";
      }

      case 'anthropic': {
        const client = new Anthropic({
          apiKey: process.env.ANTHROPIC_API_KEY!,
        });

        const res = await client.messages.create({
          model: "claude-3-haiku-20240307",
          max_tokens: 1024,
          messages: [
            {
              role: "user",
              content: fullPrompt,
            },
          ],
        });

        return res.content[0]?.type === "text"
          ? res.content[0].text
          : "";
      }

      default:
        throw new Error("Provider not supported");
    }
  }
}

export { LLMFactory, type Provider };