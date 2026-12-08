import { Link } from "@tanstack/react-router";
import { CircleAlert, Copy, Loader2, RefreshCw, Undo2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { GenerationError } from "@/hooks/use-generation";

type Props = {
  id: string;
  title: string;
  emptyText: string;
  output: string;
  original: string;
  loading: boolean;
  error: GenerationError | null;
  onChange: (value: string) => void;
  onRegenerate: () => void;
  onReset: () => void;
};

export function OutputPanel({
  id,
  title,
  emptyText,
  output,
  original,
  loading,
  error,
  onChange,
  onRegenerate,
  onReset,
}: Props) {
  const hasOutput = original.length > 0;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Couldn't copy. Select the text and copy it manually.");
    }
  };

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="min-w-0 rounded-xl border bg-card p-5 shadow-card sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id={`${id}-title`} className="text-lg font-semibold">
          {title}
        </h2>
        {loading ? (
          <span role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Generating…
          </span>
        ) : null}
      </div>

      {error ? (
        <div
          role="alert"
          className="mb-4 grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm"
        >
          <CircleAlert className="mt-0.5 size-4 text-destructive" aria-hidden="true" />
          <div className="min-w-0">
            <p>{error.message}</p>
            {error.kind === "missing-key" || error.kind === "auth" || error.kind === "model" ? (
              <Link to="/settings" className="mt-1 inline-block font-medium text-primary underline">
                Open Settings
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}

      {hasOutput ? (
        <>
          <Label htmlFor={id} className="sr-only">
            {title} (editable)
          </Label>
          <Textarea
            id={id}
            value={output}
            onChange={(event) => onChange(event.target.value)}
            disabled={loading}
            spellCheck
            className="min-h-[26rem] resize-y bg-background font-mono text-sm leading-relaxed"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            You can edit this text directly before copying it.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" onClick={copy} disabled={loading}>
              <Copy aria-hidden="true" />
              Copy
            </Button>
            <Button type="button" variant="outline" onClick={onRegenerate} disabled={loading}>
              {loading ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw aria-hidden="true" />
              )}
              Regenerate
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={onReset}
              disabled={loading || output === original}
            >
              <Undo2 aria-hidden="true" />
              Reset to original
            </Button>
          </div>
        </>
      ) : (
        <div className="flex min-h-56 items-center justify-center rounded-lg border border-dashed bg-background p-6 text-center text-sm text-muted-foreground">
          {loading ? "Working on it…" : emptyText}
        </div>
      )}
    </section>
  );
}

export function GenerateButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <Button type="submit" size="lg" disabled={loading} className="w-full sm:w-auto">
      {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
      {loading ? "Generating…" : label}
    </Button>
  );
}
