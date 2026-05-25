# DiChurch Web App — UI Kit

High-fidelity, click-through recreation of the desktop SaaS interface for DiChurch.
Built with React 18 + inline Babel transpilation so every file stays independently
editable. No build step, no external icon font — Lucide-style icons are inlined.

## How to run
Open `index.html` directly. All paths are relative.

## Dashboard direction exploration
`dashboard-variants.html` shows three distinct dashboard personalities side by side
inside a design canvas — pan/zoom, drag-to-reorder, click any artboard to focus
fullscreen:

- **A · Corporativo premium** — Linear/Vercel inspired. Dark sidebar, refined data viz, restrained color, gold accent on a single KPI.
- **B · Acolhedor & amigável** — warm cream surface, large pastel category cards, anniversary CTAs, conversational greeting.
- **C · Produtividade SaaS** — ClickUp/Asana hybrid. Inbox-style "today" list, dense KPIs, activity feed, command-K shortcut.

## State previews
The top bar of the main app exposes a **"Pré-visualizar estado"** strip on screens
that support it (Membros, Escalas, Comunicação). Toggle to inspect:
- **Padrão** — happy path with full mock data.
- **Carregando** — skeleton placeholders w/ shimmer.
- **Vazio** — illustrative empty state with primary CTA + secondary action.
- **Erro** — inline banner explaining the failure + retry.

## Architecture

```
index.html           Loads React + Babel + every JSX file below in order.
data.jsx             Mock members, events, schedules, announcements, transactions, notifications. Inline <Icon> component.
components.jsx       Shared primitives — Button, IconButton, Avatar, AvatarStack, Badge, Card, Input, StatCard, SegmentedTabs, UnderlineTabs, SectionHeader.
Shell.jsx            Sidebar (with collapse), TopBar (with search + theme toggle + notification dropdown).
Dashboard.jsx        Stats, next events, today's schedules, mural, mini calendar, birthdays, shortcuts.
Members.jsx          Filterable members table + right-pane profile drawer.
Schedules.jsx        Week grid with drag-style chips + pending acceptances.
Events.jsx           Event cards grid with cover gradients per ministry.
Communication.jsx    Channel list + Mural thread + DM thread.
Finance.jsx          KPIs, monthly bar chart, category breakdown, transactions table.
Settings.jsx         Church identity, team & permissions, plans, social, integrations.
App.jsx              Router + theme state + sidebar collapse + notification panel.
```

## Pages reachable from the sidebar
- **Dashboard** — landing page; greeting + KPIs + everything for "today".
- **Membros** — table + profile pane.
- **Escalas** — week view of volunteer scales + pending acceptances.
- **Eventos** — card grid of upcoming events.
- **Comunicação** — Slack-style channel list with mural + group chat thread.
- **Financeiro** — KPIs + chart + transactions.
- **Configurações** — 5-tab settings (Igreja, Equipe, Plano, Redes sociais, Integrações).

## Dark mode
Click the moon/sun icon in the top bar. Toggles `data-theme="dark"` on `<html>`,
which switches every token defined in `colors_and_type.css`.

## What's intentionally simple
- No real routing — `App.jsx` switches a `page` string in state.
- Forms render but don't validate or submit.
- Drag-and-drop on the schedule grid is visual only (`cursor: grab`).
- The chart is hand-built CSS bars, not a charting library — fine for a UI kit.

## Adding to the system
1. Need a new ministry color? Add tokens to `colors_and_type.css` and a `MINISTRY_TONE` entry in `components.jsx`.
2. Need a new primitive? Add it to `components.jsx` and `Object.assign(window, {...})` at the bottom so other files can use it.
3. Need a new screen? Create `MyScreen.jsx`, register on `window`, add to `App.jsx`'s page map and the `Sidebar` nav array.
