import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Field, PageIntro, Panel, selectClass } from "@/components/form-field";
import { GenerateButton, OutputPanel } from "@/components/output-panel";
import { Textarea } from "@/components/ui/textarea";
import { useGeneration } from "@/hooks/use-generation";
import {
  AUDIENCES,
  LENGTHS,
  TONES,
  buildEmailPrompt,
  type Audience,
  type EmailLength,
  type Tone,
} from "@/lib/prompts";
import { validateText } from "@/lib/validation";

export const Route = createFileRoute("/email-generator")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator | AI Workplace Productivity Assistant" },
      { name: "description", content: "Write a ready-to-send email for a client, manager, team or colleague in the tone and length you choose." },
      { property: "og:title", content: "Smart Email Generator | AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Write a ready-to-send email for a client, manager, team or colleague in the tone and length you choose." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EmailGenerator,
});

const CONTEXT_LIMITS = { label: "Context", min: 10, max: 2000 };

function EmailGenerator() {
  const [audience, setAudience] = useState<Audience>("client");
  const [tone, setTone] = useState<Tone>("formal");
  const [length, setLength] = useState<EmailLength>("medium");
  const [context, setContext] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const generation = useGeneration();

  const generate = () => {
    const check = validateText(context, CONTEXT_LIMITS);
    if (!check.ok) {
      setFieldError(check.message);
      return;
    }
    setFieldError(null);
    void generation.run(buildEmailPrompt({ audience, tone, length, context }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    generate();
  };

  return (
    <div>
      <PageIntro
        title="Smart Email Generator"
        description="Describe what the email is about and who it's for. You'll get a draft with a subject line, greeting, body and closing."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Email details">
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field id="audience" label="Audience">
                <select
                  id="audience"
                  className={selectClass}
                  value={audience}
                  onChange={(event) => setAudience(event.target.value as Audience)}
                >
                  {AUDIENCES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="tone" label="Tone">
                <select
                  id="tone"
                  className={selectClass}
                  value={tone}
                  onChange={(event) => setTone(event.target.value as Tone)}
                >
                  {TONES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="length" label="Length">
                <select
                  id="length"
                  className={selectClass}
                  value={length}
                  onChange={(event) => setLength(event.target.value as EmailLength)}
                >
                  {LENGTHS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field
              id="context"
              label="Context"
              hint={`What should the email say? ${context.trim().length} / ${CONTEXT_LIMITS.max} characters.`}
              error={fieldError}
            >
              <Textarea
                id="context"
                value={context}
                onChange={(event) => setContext(event.target.value)}
                placeholder="e.g. Let the client know the report will be two days late because of a data issue, and offer a call on Thursday."
                aria-invalid={fieldError ? true : undefined}
                aria-describedby={fieldError ? "context-error context-hint" : "context-hint"}
                className="min-h-44 bg-background"
              />
            </Field>
            <GenerateButton loading={generation.loading} label="Generate email" />
          </form>
        </Panel>

        <OutputPanel
          id="email-output"
          title="Email draft"
          emptyText="Your email draft will appear here."
          output={generation.output}
          original={generation.original}
          loading={generation.loading}
          error={generation.error}
          onChange={generation.setOutput}
          onRegenerate={generate}
          onReset={generation.reset}
        />
      </div>
    </div>
  );
}
