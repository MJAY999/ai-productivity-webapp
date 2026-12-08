import { ShieldAlert } from "lucide-react";

export const RESPONSIBLE_AI_TEXT =
  "AI output can contain mistakes or bias. Review before use. Do not enter passwords, ID numbers or confidential personal data.";

export function ResponsibleAiNotice() {
  return (
    <div
      role="note"
      aria-label="Responsible AI notice"
      className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 border-b border-warning-border bg-warning px-4 py-2.5 text-sm text-warning-foreground sm:px-6"
    >
      <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p className="min-w-0 leading-snug">{RESPONSIBLE_AI_TEXT}</p>
    </div>
  );
}
