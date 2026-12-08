// Calls OpenAI or Gemini straight from the browser with the key the person
// entered in Settings. The key never touches this app's server.
import { z } from "zod";

import { PROVIDER_LABELS, type Settings } from "./settings";
import type { Prompt } from "./prompts";

export const TEMPERATURE = 0.4;

export type AiErrorKind = "missing-key" | "network" | "auth" | "rate-limit" | "model" | "api" | "empty";

export class AiError extends Error {
  kind: AiErrorKind;
  constructor(kind: AiErrorKind, message: string) {
    super(message);
    this.name = "AiError";
    this.kind = kind;
  }
}

const openAiResponse = z.object({
  choices: z.array(z.object({ message: z.object({ content: z.string().nullish() }) })),
});

const geminiResponse = z.object({
  candidates: z
    .array(
      z.object({
        content: z
          .object({ parts: z.array(z.object({ text: z.string().optional() })).optional() })
          .optional(),
      }),
    )
    .optional(),
});

const errorBody = z.object({ error: z.object({ message: z.string().optional() }) });

async function readProviderMessage(response: Response): Promise<string> {
  try {
    const parsed = errorBody.safeParse(await response.json());
    return parsed.success ? (parsed.data.error.message ?? "") : "";
  } catch {
    return "";
  }
}

async function toApiError(response: Response, providerName: string, model: string): Promise<AiError> {
  const detail = await readProviderMessage(response);
  const suffix = detail ? ` (${providerName} said: ${detail})` : "";
  if (response.status === 401 || response.status === 403) {
    return new AiError(
      "auth",
      `${providerName} rejected the API key. Check the key in Settings and try again.`,
    );
  }
  if (response.status === 400 && /api key/i.test(detail)) {
    return new AiError(
      "auth",
      `${providerName} rejected the API key. Check the key in Settings and try again.`,
    );
  }
  if (response.status === 429) {
    return new AiError(
      "rate-limit",
      `${providerName} is limiting requests or your account is out of quota. Wait a moment and try again.`,
    );
  }
  if (response.status === 404) {
    return new AiError(
      "model",
      `${providerName} doesn't recognise the model "${model}". Check the model name in Settings.`,
    );
  }
  if (response.status >= 500) {
    return new AiError(
      "api",
      `${providerName} is having trouble right now. Please try again in a moment.`,
    );
  }
  return new AiError("api", `${providerName} couldn't complete the request.${suffix}`);
}

export async function generateText(settings: Settings, prompt: Prompt): Promise<string> {
  const provider = settings.provider;
  const providerName = PROVIDER_LABELS[provider];
  const { model, apiKey } = settings[provider];

  if (!apiKey.trim()) {
    throw new AiError(
      "missing-key",
      `Add your ${providerName} API key in Settings before generating.`,
    );
  }

  let response: Response;
  try {
    if (provider === "openai") {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey.trim()}` },
        body: JSON.stringify({
          model,
          temperature: TEMPERATURE,
          messages: [
            { role: "system", content: prompt.system },
            { role: "user", content: prompt.user },
          ],
        }),
      });
    } else {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey.trim() },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: prompt.system }] },
            contents: [{ role: "user", parts: [{ text: prompt.user }] }],
            generationConfig: { temperature: TEMPERATURE },
          }),
        },
      );
    }
  } catch {
    throw new AiError(
      "network",
      `Couldn't reach ${providerName}. Check your internet connection and try again.`,
    );
  }

  if (!response.ok) throw await toApiError(response, providerName, model);

  let text = "";
  try {
    const json: unknown = await response.json();
    if (provider === "openai") {
      text = openAiResponse.parse(json).choices[0]?.message.content ?? "";
    } else {
      const parts = geminiResponse.parse(json).candidates?.[0]?.content?.parts ?? [];
      text = parts.map((part) => part.text ?? "").join("");
    }
  } catch {
    throw new AiError("api", `${providerName} sent back a reply this app couldn't read. Please try again.`);
  }

  if (!text.trim()) {
    throw new AiError("empty", `${providerName} returned an empty reply. Please try again.`);
  }
  return text;
}
