import { useCallback, useState } from "react";

import { AiError, generateText, type AiErrorKind } from "@/lib/ai-client";
import { withDraftFooter, type Prompt } from "@/lib/prompts";
import { loadSettings } from "@/lib/settings";

export type GenerationError = { kind: AiErrorKind; message: string };

export function useGeneration() {
  const [output, setOutput] = useState("");
  const [original, setOriginal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<GenerationError | null>(null);

  const run = useCallback(async (prompt: Prompt) => {
    setLoading(true);
    setError(null);
    try {
      const text = withDraftFooter(await generateText(loadSettings(), prompt));
      setOutput(text);
      setOriginal(text);
    } catch (err) {
      if (err instanceof AiError) {
        setError({ kind: err.kind, message: err.message });
      } else {
        setError({ kind: "api", message: "Something went wrong. Please try again." });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => setOutput(original), [original]);

  return { output, setOutput, original, loading, error, run, reset };
}
