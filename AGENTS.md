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

## Site rules
- Landing page sections live in src/components/sections/; header, footer, and nav live in src/components/site/; text motion lives in src/components/motion/. 3D books are pure CSS (Book3D.tsx) so no image assets are needed.
- Text reveal triggers in-view on the outer wrapper, never on clipped inner spans (IntersectionObserver never fires on fully clipped elements).
- Contact form is front-end only (shows thank-you); wiring to storage/email is still open.
- Original inner-page content is stored as structured data in src/content/original-pages.json and rendered by src/pages/; keep source wording separate from presentation to preserve it across redesigns.
- Use standalone routes at the original About, Contact, and six service URLs, with /services as an overview; preserve the legacy ghost-writing URL with a permanent redirect so old links remain usable.
- The inner-page contact form composes a mailto draft and never claims delivery; direct email/storage delivery remains unconnected.
