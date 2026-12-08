import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Field, PageIntro, Panel, selectClass } from "@/components/form-field";
import { GenerateButton, OutputPanel } from "@/components/output-panel";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useGeneration } from "@/hooks/use-generation";
import { PLAN_TYPES, buildPlannerPrompt, type PlanType } from "@/lib/prompts";
import { validateText } from "@/lib/validation";

export const Route = createFileRoute("/task-planner")({
  head: () => ({
    meta: [
      { title: "AI Task Planner | AI Workplace Productivity Assistant" },
      { name: "description", content: "Prioritise your tasks and get a time-blocked daily or weekly schedule with buffer time built in." },
      { property: "og:title", content: "AI Task Planner | AI Workplace Productivity Assistant" },
      { property: "og:description", content: "Prioritise your tasks and get a time-blocked daily or weekly schedule with buffer time built in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TaskPlanner,
});

const TASKS_LIMITS = { label: "Task list", min: 10, max: 5000 };
const MIN_HOURS = 1;
const MAX_HOURS = 16;

function TaskPlanner() {
  const [planType, setPlanType] = useState<PlanType>("daily");
  const [hours, setHours] = useState("8");
  const [startDate, setStartDate] = useState("");
  const [tasks, setTasks] = useState("");
  const [hoursError, setHoursError] = useState<string | null>(null);
  const [tasksError, setTasksError] = useState<string | null>(null);
  const generation = useGeneration();

  const generate = () => {
    const hoursPerDay = Number(hours);
    const hoursValid =
      hours.trim() !== "" &&
      Number.isFinite(hoursPerDay) &&
      hoursPerDay >= MIN_HOURS &&
      hoursPerDay <= MAX_HOURS;
    const check = validateText(tasks, TASKS_LIMITS);
    setHoursError(
      hoursValid ? null : `Enter work hours between ${MIN_HOURS} and ${MAX_HOURS} per day.`,
    );
    setTasksError(check.ok ? null : check.message);
    if (!hoursValid || !check.ok) return;
    void generation.run(buildPlannerPrompt({ planType, hoursPerDay, startDate, tasks }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    generate();
  };

  return (
    <div>
      <PageIntro
        title="AI Task Planner"
        description="List what's on your plate. You'll get priorities with reasons, a time-blocked schedule with buffer, time-saving tips and any conflicts to resolve."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Plan details">
          <form onSubmit={onSubmit} noValidate className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-[1fr_1fr_1.4fr]">
              <Field id="plan-type" label="Plan type">
                <select
                  id="plan-type"
                  className={selectClass}
                  value={planType}
                  onChange={(event) => setPlanType(event.target.value as PlanType)}
                >
                  {PLAN_TYPES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="hours" label="Work hours per day" error={hoursError}>
                <Input
                  id="hours"
                  type="number"
                  inputMode="decimal"
                  min={MIN_HOURS}
                  max={MAX_HOURS}
                  step="0.5"
                  value={hours}
                  onChange={(event) => setHours(event.target.value)}
                  aria-invalid={hoursError ? true : undefined}
                  aria-describedby={hoursError ? "hours-error" : undefined}
                  className="h-10 bg-card"
                />
              </Field>
              <Field id="start-date" label="Start date (optional)">
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="h-10 bg-card"
                />
              </Field>
            </div>
            <Field
              id="tasks"
              label="Task list"
              hint={`One task per line works best. ${tasks.trim().length.toLocaleString("en")} / ${TASKS_LIMITS.max.toLocaleString("en")} characters.`}
              error={tasksError}
            >
              <Textarea
                id="tasks"
                value={tasks}
                onChange={(event) => setTasks(event.target.value)}
                placeholder={"e.g.\nFinish Q4 budget draft (due Friday)\nReview supplier contract\nPrepare slides for Monday stand-up"}
                aria-invalid={tasksError ? true : undefined}
                aria-describedby={tasksError ? "tasks-error tasks-hint" : "tasks-hint"}
                className="min-h-56 bg-background"
              />
            </Field>
            <GenerateButton loading={generation.loading} label="Build my plan" />
          </form>
        </Panel>

        <OutputPanel
          id="plan-output"
          title="Your plan"
          emptyText="Your plan will appear here."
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
