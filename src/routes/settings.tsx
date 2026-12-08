import { createFileRoute } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Field, PageIntro, Panel, selectClass } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DEFAULT_MODELS,
  PROVIDERS,
  PROVIDER_LABELS,
  defaultSettings,
  loadSettings,
  saveSettings,
  type Provider,
  type Settings,
} from "@/lib/settings";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings | AI Workplace Productivity Assistant" },
      { name: "description", content: "Choose your AI provider and model, and add your own API key for this browser session." },
      { property: "og:title", content: "Settings | AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Choose your AI provider and model, and add your own API key for this browser session." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [showKey, setShowKey] = useState(false);
  const [modelError, setModelError] = useState<string | null>(null);

  // sessionStorage exists only in the browser, so read it after the page loads.
  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const provider = settings.provider;
  const current = settings[provider];

  const updateCurrent = (patch: Partial<Settings[Provider]>) => {
    setSettings((prev) => ({ ...prev, [provider]: { ...prev[provider], ...patch } }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!current.model.trim()) {
      setModelError("Enter a model name.");
      return;
    }
    setModelError(null);
    const cleaned: Settings = {
      ...settings,
      [provider]: { model: current.model.trim(), apiKey: current.apiKey.trim() },
    };
    saveSettings(cleaned);
    setSettings(cleaned);
    toast.success("Settings saved for this session");
  };

  const clearKey = () => {
    const cleaned: Settings = { ...settings, [provider]: { ...current, apiKey: "" } };
    saveSettings(cleaned);
    setSettings(cleaned);
    toast.success(`${PROVIDER_LABELS[provider]} key removed`);
  };

  return (
    <div className="max-w-2xl">
      <PageIntro
        title="Settings"
        description="Choose which AI service to use and add your own key. The key stays in this browser tab only and is forgotten when you close it."
      />
      <Panel title="AI provider">
        <form onSubmit={onSubmit} noValidate className="grid gap-4">
          <Field id="provider" label="Provider">
            <select
              id="provider"
              className={selectClass}
              value={provider}
              onChange={(event) =>
                setSettings((prev) => ({ ...prev, provider: event.target.value as Provider }))
              }
            >
              {PROVIDERS.map((option) => (
                <option key={option} value={option}>
                  {PROVIDER_LABELS[option]}
                </option>
              ))}
            </select>
          </Field>

          <Field
            id="model"
            label="Model name"
            hint={`Suggested: ${DEFAULT_MODELS[provider]}`}
            error={modelError}
          >
            <Input
              id="model"
              value={current.model}
              onChange={(event) => updateCurrent({ model: event.target.value })}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={modelError ? true : undefined}
              aria-describedby={modelError ? "model-error model-hint" : "model-hint"}
              className="h-10 bg-card"
            />
          </Field>

          <Field
            id="api-key"
            label={`${PROVIDER_LABELS[provider]} API key`}
            hint="Sent only to the provider you chose, straight from your browser."
          >
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <Input
                id="api-key"
                type={showKey ? "text" : "password"}
                value={current.apiKey}
                onChange={(event) => updateCurrent({ apiKey: event.target.value })}
                autoComplete="off"
                spellCheck={false}
                aria-describedby="api-key-hint"
                className="h-10 bg-card"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-10"
                onClick={() => setShowKey((value) => !value)}
                aria-label={showKey ? "Hide API key" : "Show API key"}
              >
                {showKey ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </Button>
            </div>
          </Field>

          <div className="flex flex-wrap gap-2">
            <Button type="submit">Save settings</Button>
            <Button type="button" variant="ghost" onClick={clearKey} disabled={!current.apiKey}>
              Remove key
            </Button>
          </div>
        </form>
      </Panel>
    </div>
  );
}
