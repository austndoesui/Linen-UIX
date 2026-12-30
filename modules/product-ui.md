---
name: product-ui
description: Patterns for post-login web app screens: shell and sidebar, editor, agent panel, settings, billing, tables, onboarding, auth, and the states each needs.
load_when: designing or porting app screens (dashboard, editor, settings, auth, onboarding, chat or agent UI)
---

# Product UI

## Shell

- **Sidebar 240px** (collapses to a 64px rail): search, one neutral "New project" button (the accent is saved for the page's action), primary nav (Projects, Templates, Published sites, Archive), a Recent list, then usage meter and the user row at the bottom. The user menu holds Settings, Team, Billing, Integrations, Domains, Docs and Changelog. Recent rows show tile, time and the prompt; secondary metadata only if it is real data.
- **Top bar 48px** in the editor: project name, device switcher (Desktop, Tablet, Mobile), mode tabs, Publish (the single primary button).
- Page header: title (`xl`), one-line description, the page's primary action on the right.
- Settings: a secondary nav on the left, content max 720, rows separated by `hair` lines, one Save per section.

## Editor (designed at 1440x900)

- Main area with 16px padding: composer on top, a one-line live status under it, the canvas filling the rest.
- **Canvas**: empty frames named in a tag above each; selection outline with handles and a name tag; zoom control at bottom centre. No invented content inside frames.
- **Right column 360px**, collapsible. Empty: history grouped "This week" and "Older", plus New. Active: the chat, with a back-to-History control. Under 1100px it overlays the canvas.
- **Inspector** floats over the canvas only when something is selected, never covers the selection.
- **Composer**: large when empty, then 1 to 2 auto-growing lines. Attach, `@` context, model picker, send/Stop. Enter sends, Shift+Enter adds a line. `/` opens commands.

## Agent panel

Bubbles: user right-aligned (max 80%, `raised`), agent left-aligned (max 90%, `panel` with border). Design these as cards, each a distinct state: 
- **Question** (max 3 per turn, tappable options, a "why I'm asking" line, number keys, Skip/Next; types single, multiple, direction tiles, free text; answered cards collapse to a summary).
- **Plan** (short list, Approve, Edit, Cancel; nothing is drawn before approval).
- **Progress** (pinned task list, queued message, skills-in-use chips, frames done / building / waiting).
- **Approval** for destructive actions, **Stopped**, **Error with retry**, **Out of generations**, **Offline**, **Jump to latest**.
- **Done**: summary, changed screens as rows, Undo, Review changes (before/after per frame, Keep or Revert), checkpoint with Restore, follow-up chips.
Honest rule: a card exists only if the agent protocol can drive it. Otherwise it is marked design-only.

## Page patterns

| Page | Needs |
|---|---|
| Dashboard / projects | Search, filter, grid/list toggle, project tile with name and last edit, New project, empty state with a prompt box, loading skeleton, error |
| Table (team, invoices, domains) | Header row, mono numerals, row actions in a menu, empty, loading, error, bulk bar only if bulk actions exist |
| Billing | Plan card, usage meter with the number and unit, invoices table, upgrade comparison with the real difference only |
| Forms | Label above, hint under, validation on blur, one primary button, destructive actions separated at the bottom |
| Onboarding | One question per screen, a visible Skip, progress as dots not percent |
| Share (public) | Slim top bar with product mark and "Made with", the artefact fills the page |
| Docs / changelog | 720px reading column, sticky in-page nav, dated entries with a type chip |
| 404 / error | One sentence, one link home, optional glow shader, a request id on error |

## Auth

Two panes: form on the left (max 360, centred), a full-bleed live shader on the right, hidden under 900px. One shader mounted for all auth routes (login, signup, verify, forgot, reset, invite) so it never restarts. Social sign-in buttons are default buttons, the email button is Primary. Errors sit under the field. Verify-email shows the address and a resend with a cooldown.

## Every page: states

Empty (what goes here + first step), Loading (skeleton matching the final layout, no spinners over content), Error (what happened, retry), Partial (some data failed), Offline, No permission. Reduce the layout shift between them to zero.

## Accessibility

Landmarks, a skip link, logical tab order, visible focus, labels on every control, aria-live for status text, keyboard paths for every pointer action (including canvas selection and the agent composer), 44px touch targets, 200% zoom.

## Porting designs into an existing codebase

Audit first and write the findings down (pages, components, tokens, hard-coded styles) before any code, and wait for approval. Change the UI layer only: not data layer, stores, streaming, routes, auth logic or agent behaviour. If a designed route does not exist, create a UI-only page with an empty state and `TODO(backend)`; do not invent endpoints or fake data. One branch and one screenshot set per batch, baseline screenshots before touching anything, delete old components only at the end.
