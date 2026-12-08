import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Field, PageIntro, Panel } from "@/components/form-field";
import { GenerateButton, OutputPanel } from "@/components/output-panel";
import { Textarea } from "@/components/ui/textarea";
import { useGeneration } from "@/hooks/use-generation";
import { buildMeetingPrompt } from "@/lib/prompts";
import { validateText } from "@/lib/validation";

export const Route = createFileRoute("/meeting-summarizer")({
  head: () => ({
    meta: [
      { title: "Meeting Notes Summarizer | AI Workplace Productivity Assistant" },
      { name: "description", content: "Turn pasted meeting notes or a transcript into a summary, decisions, action items and open questions." },
      { property: "og:title", content: "Meeting Notes Summarizer | AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Turn pasted meeting notes or a transcript into a summary, decisions, action items and open questions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MeetingSummarizer,
});

const NOTES_LIMITS = { label: "Meeting notes", min: 50, max: 20000 };

function MeetingSummarizer() {
  const [notes, setNotes] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const generation = useGeneration();

  const generate = () => {
    const check = validateText(notes, NOTES_LIMITS);
    if (!check.ok) {
      setFieldError(check.message);
      return;
    }
    setFieldError(null);
    void generation.run(buildMeetingPrompt({ notes }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    generate();
  };

  return (
    <div>
      <PageIntro
        title="Meeting Notes Summarizer"
        description="Paste your notes or transcript. You'll get a summary, key points, decisions, an action table, deadlines and risks, and questions to confirm."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Meeting notes">
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            <Field
              id="notes"
              label="Notes or transcript"
              hint={`${notes.trim().length.toLocaleString("en")} / ${NOTES_LIMITS.max.toLocaleString("en")} characters.`}
              error={fieldError}
            >
              <Textarea
                id="notes"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Paste your meeting notes or transcript here…"
                aria-invalid={fieldError ? true : undefined}
                aria-describedby={fieldError ? "notes-error notes-hint" : "notes-hint"}
                className="min-h-96 bg-background"
              />
            </Field>
            <GenerateButton loading={generation.loading} label="Summarise notes" />
          </form>
        </Panel>

        <OutputPanel
          id="meeting-output"
          title="Meeting summary"
          emptyText="Your meeting summary will appear here."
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
