// AI provider settings. Kept in sessionStorage only, so the key is gone when the tab closes.

export const PROVIDERS = ["openai", "gemini"] as const;
export type Provider = (typeof PROVIDERS)[number];

export const PROVIDER_LABELS: Record<Provider, string> = {
  openai: "OpenAI",
  gemini: "Google Gemini",
};

export const DEFAULT_MODELS: Record<Provider, string> = {
  openai: "gpt-4o-mini",
  gemini: "gemini-2.5-flash",
};

export type ProviderSettings = { model: string; apiKey: string };
export type Settings = { provider: Provider } & Record<Provider, ProviderSettings>;

const STORAGE_KEY = "awpa.settings";

export function defaultSettings(): Settings {
  return {
    provider: "openai",
    openai: { model: DEFAULT_MODELS.openai, apiKey: "" },
    gemini: { model: DEFAULT_MODELS.gemini, apiKey: "" },
  };
}

function readProvider(value: unknown, fallback: ProviderSettings): ProviderSettings {
  if (typeof value !== "object" || value === null) return fallback;
  const record = value as Record<string, unknown>;
  const model = record["model"];
  const apiKey = record["apiKey"];
  return {
    model: typeof model === "string" && model.trim() ? model : fallback.model,
    apiKey: typeof apiKey === "string" ? apiKey : "",
  };
}

/** Browser only: call from an effect or an event handler. */
export function loadSettings(): Settings {
  const defaults = defaultSettings();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return {
      provider: parsed["provider"] === "gemini" ? "gemini" : "openai",
      openai: readProvider(parsed["openai"], defaults.openai),
      gemini: readProvider(parsed["gemini"], defaults.gemini),
    };
  } catch {
    return defaults;
  }
}

export function saveSettings(settings: Settings): void {
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
