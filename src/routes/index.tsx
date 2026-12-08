import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarClock, Mail, NotebookPen } from "lucide-react";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard | AI Workplace Productivity Assistant" },
      {
        name: "description",
        content:
          "Write emails, summarise meetings and plan your work with AI drafts you can review and edit.",
      },
      { property: "og:title", content: "AI Workplace Productivity Assistant" },
      {
        property: "og:description",
        content:
          "Write emails, summarise meetings and plan your work with AI drafts you can review and edit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tools = [
  {
    to: "/email-generator",
    title: "Smart Email Generator",
    description: "Turn a few notes into a ready-to-send email for any audience and tone.",
    icon: Mail,
  },
  {
    to: "/meeting-summarizer",
    title: "Meeting Notes Summarizer",
    description: "Paste notes or a transcript and get decisions, actions and open questions.",
    icon: NotebookPen,
  },
  {
    to: "/task-planner",
    title: "AI Task Planner",
    description: "Prioritise your task list and get a time-blocked daily or weekly plan.",
    icon: CalendarClock,
  },
] as const;

function Index() {
  return (
    <div>
      <section className="rounded-2xl border bg-card p-6 shadow-card sm:p-10">
        <p className="text-sm font-medium text-primary">Welcome</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Get the routine work off your desk.
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Pick a tool, give it your notes, and get a draft you can edit before you use it. You stay
          in control of every word.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          First time here?{" "}
          <Link to="/settings" className="font-medium text-primary underline">
            Add your AI key in Settings
          </Link>{" "}
          to get started.
        </p>
      </section>

      <h2 className="mt-8 mb-4 text-lg font-semibold">Your tools</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {tools.map((tool) => (
          <li key={tool.to} className="min-w-0">
            <Link
              to={tool.to}
              className="group flex h-full flex-col rounded-xl border bg-card p-5 shadow-card transition-colors hover:border-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-accent-foreground">
                <tool.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{tool.title}</h3>
              <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{tool.description}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                Open tool
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
