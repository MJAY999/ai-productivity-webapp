<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- AI provider calls go straight from the browser in `src/lib/ai-client.ts` with the visitor's own key from sessionStorage (`src/lib/settings.ts`). Why: the key must never reach or be stored on our server.
- All prompt text lives in `src/lib/prompts.ts`; tool pages only pass form values to its builders. Why: one place to keep the shared safety rules and `<user_input>` wrapping.
- Input checks live in `src/lib/validation.ts` and are covered by `src/test/validation.test.ts`. Why: every tool must apply the same sensitive-data blocks.
- Tool pages share `useGeneration` and `OutputPanel`. Why: editable output, Copy, Regenerate and Reset behave the same everywhere.
- Dark mode is the `dark` class on `<html>`, set before paint by the inline script in `__root.tsx`. Why: avoids a flash of the wrong theme.
