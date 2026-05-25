# DiChurch — Design System

A modern SaaS for church management, built for the Brazilian market (pt-BR).
DiChurch helps churches of all sizes organize members, scales (volunteer rotations),
events, internal communication, and finances — with the polish of Notion / Linear /
Asana, not the dated feel of legacy church software.

## 🚀 Apresentar / hospedar

- **Apresentação ao vivo:** abra `index.html` (ou `Prototype.html`) — abre o protótipo navegável com 9 cenas.
- **GitHub Pages:**
  1. Crie um repositório no GitHub e suba tudo (`git init && git add . && git commit -m "first" && git remote add origin … && git push -u origin main`).
  2. No repositório → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: `main` / pasta `/ (root)` → **Save**.
  3. Em ~1 min, a URL fica disponível em `https://<seu-usuario>.github.io/<seu-repo>/`. Como `index.html` está na raiz, o protótipo abre direto.
- **Offline:** o protótipo funciona sem internet, exceto pelas fontes (Google Fonts) e React/Babel (CDN unpkg) — esses dependem de rede. Para apresentação 100% offline, podemos gerar um HTML standalone (me peça).

> **Status:** This design system was bootstrapped from a product brief, with no
> existing brand assets, codebase, or Figma file attached. All visual decisions
> (color, type, motion, iconography) are originals, intended as a starting point.

---

## Source inputs

| Source | Provided? | Notes |
|---|---|---|
| Codebase / GitHub | ❌ | None attached. |
| Figma file | ❌ | None attached. |
| Logo / brand kit | ❌ | Wordmark + glyph designed in-system; replace when real logo arrives. |
| Slide template | ❌ | None attached — no `slides/` folder created. |
| Reference products | ✅ (descriptive) | Notion, Trello, Asana, ClickUp, Slack, Monday — used for tone, not pixels. |

---

## Brand at a glance

- **Name:** DiChurch
- **Tagline:** *Organização que acolhe.* ("Organization that welcomes.")
- **Audience:** Pastors, ministry leaders, volunteer coordinators, and admin staff at small, medium, and large Brazilian churches.
- **Voice:** Calm, clear, warm — never preachy, never corporate-cold. Avoids religious clichés in UI copy.
- **Visual personality:** Indigo moderno + mint produtivo + amber acolhedor. SaaS de produtividade pensado para pessoas reais. Manrope tipografia. Hairlines refinadas, sombras suaves, cantos arredondados sem exagero.

---

## Index — root manifest

| Path | What it is |
|---|---|
| `README.md` | This file — brand, voice, visual foundations, iconography. |
| `SKILL.md` | Agent-Skills entry point — read first if invoked as a skill. |
| `colors_and_type.css` | All design tokens (color, type, spacing, radii, shadows) for light + dark. |
| `fonts/` | Webfont files (Manrope, JetBrains Mono) + license info. |
| `assets/` | Logos, glyph, illustrations, icon references. |
| `preview/` | Small HTML cards that populate the Design System tab. |
| `branding/` | 4 direções de identidade visual completas (brand sheet + login + dashboard + mobile cada). |
| `ui_kits/web_app/` | Desktop SaaS UI kit. Dashboard, Membros, Escalas, Eventos, Comunicação, Financeiro, Configurações — all with light + dark + state previews. |
| `ui_kits/web_app/dashboard-variants.html` | Three dashboard direction explorations side-by-side (Corporativo, Acolhedor, Produtividade). |
| `ui_kits/mobile/` | Mobile UI kit — protótipo navegável + 14 telas: Home, Escalas (lista→detalhe→confirm/decline→conflito), Comunicação (canais, threads, reações, DMs), Pessoas (lista→perfil→onboarding 3 passos). |
| `ui_kits/auth/` | Authentication flows — login, signup, onboarding, church selection. |

---

## CONTENT FUNDAMENTALS

DiChurch is written in **Brazilian Portuguese**. The voice walks a careful line:
warm enough to feel pastoral, neutral enough to feel like software anyone in the
church can use without theological framing.

### Tone
- **Calm and confident.** No exclamation points except for celebratory moments (aniversários, primeira visita).
- **Welcoming, not preachy.** No "Deus abençoe" in UI chrome, no scripture references in button labels, no crosses-as-icons.
- **Practical.** Labels describe what the button *does* in plain language.
- **Inclusive of all denominations.** Avoid terminology specific to one tradition (no "missa", no "culto de libertação"; prefer "culto", "encontro", "evento").

### Person & address
- **Você** form throughout — never *tu*, never *o senhor / a senhora*.
- Address the *user* directly: "Você tem 3 escalas esta semana" — not "O usuário tem...".
- Avoid the church name in chrome copy ("Sua igreja" or just the operation, e.g. "Membros", "Eventos").

### Casing
- **Sentence case** for buttons, menu items, page titles, and table headers: *"Adicionar membro"*, not *"Adicionar Membro"*.
- **Title Case** only for proper nouns (DiChurch, names of ministries the user typed themselves).
- **ALL CAPS** is reserved for tiny eyebrow labels above section titles (e.g. `PRÓXIMOS EVENTOS`) — sparingly, tracked +0.08em.

### Emoji & punctuation
- **No emoji in UI chrome.** Members may show emoji inside their own typed content (comments, mural messages) but the product itself doesn't decorate with them.
- En-dash (–) for ranges: *"08:00 – 10:00"*. Em-dash (—) for asides.
- Brazilian date format: *14 de mai. de 2026*, time in 24h: *19:30*.
- Money: *R$ 1.234,56* (comma decimal, period thousands).

### Specific copy examples

| Context | DiChurch ✅ | Avoid ❌ |
|---|---|---|
| Empty state, members | "Nenhum membro cadastrado ainda. Adicione o primeiro para começar." | "Ops! Que pena, sua igreja ainda não tem ninguém!" |
| Success toast | "Escala salva." | "Tudo certo! Sua escala foi salva com sucesso! 🎉" |
| Destructive confirm | "Remover este membro? Esta ação não pode ser desfeita." | "Tem certeza absoluta que deseja excluir permanentemente?" |
| Birthday widget header | "Aniversariantes da semana" | "🎂 Festinhas da semana!" |
| Login CTA | "Entrar" | "Entrar na sua casa" |
| Onboarding step | "Vamos configurar sua igreja em 3 passos." | "Bem-vindo(a) à família DiChurch!" |
| Notification | "Lucas confirmou presença na escala de domingo." | "Boa notícia! Lucas vai estar lá!" |

### Numbers & data
- Counts use the plural agreement: *"1 membro"*, *"12 membros"*.
- Currency cells right-align; names left-align; dates left-align.
- Percentages: integer when ≥10% (*"42%"*), one decimal below (*"3,2%"*).

---

## VISUAL FOUNDATIONS

### Color
- **Primary:** `#4F46E5` — modern indigo. Confident, productive, contemporary. The dominant brand color, used for primary CTAs, focused inputs, the logo mark.
- **Accent (productivity):** `#10B981` (mint). Success states, confirmations, the "spark" on the logo. Signals that the system is responsive.
- **Warm (humanization):** `#F59E0B` (amber). Used *sparingly* for community moments — birthdays, pinned messages, celebratory empty states. Never on primary CTAs.
- **Neutrals:** cool slate ramp (10 steps from `#F7F8FA` to `#0A0B14`).
- **Semantic:** mint `#10B981`, amber `#F59E0B`, red `#E03E3E`, info = primary.
- **Dark mode:** background `#0A0B14`, surfaces step up via lightness, not colored tints.

### Type
- **Display & UI:** **Manrope** (400/500/600/700/800). Geometric sans, altamente legível, ligeiramente tighter than Inter — the SaaS-productivity standard.
- **Numeric & code:** **JetBrains Mono** (400/500/600). For figures, IDs, code, keyboard shortcuts. Tabular figures locked on.
- **No Inter, no Roboto, no system fonts** in the product — avoided per the brief's "modern startup" requirement and the design guidelines' overused-font list.

### Spacing
- Base unit **4px**. Scale: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 56 / 80.
- Page gutter on desktop: 32 px. On mobile: 16 px.
- Card padding: 20–24 px. Tight-mode lists: 12 px row height.

### Radii
- **Inputs & buttons:** 10 px. Pill buttons for filter chips only.
- **Cards & modals:** 14 px (16 for large hero cards).
- **Avatars:** circular.
- Never sharp 0-radius corners except dividers.

### Elevation & shadows
A two-layer shadow system — one tight contact shadow, one diffused ambient. Both use the primary blue at very low alpha so dark mode keeps the same family without going gray.
- **Resting card (light):** `0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 0 rgba(15, 23, 42, 0.02) inset`
- **Floating menu / modal:** `0 8px 24px -8px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.06)`
- **Dark mode:** shadows replaced by a 1px hairline border at `rgba(255,255,255,0.06)` plus a subtle gradient overlay on raised surfaces.

### Borders
- **Hairline:** 1 px, `oklch(92% 0.01 250)` in light, `oklch(22% 0.02 250)` in dark.
- **Focus:** 2 px outset ring in primary blue at 35% opacity, offset 2 px.
- **Selected / active:** 1.5 px in primary blue.

### Backgrounds
- **App canvas:** flat — `#F7F8FB` light, `#0B1020` dark. No textures, no gradients, no patterns.
- **Marketing surfaces only:** allow a single soft radial gradient (blue → transparent) anchored top-right. Never used inside the product.
- **Avatars without photos:** a deterministic 2-color gradient seeded from the member's initials, kept at low saturation.

### Imagery
- **Photography vibe:** warm, natural light. Real people in real spaces. Not stock-photo-glossy, not religious-art. Slight film grain optional.
- **Color treatment:** preserve original color (no duotone), but cards can apply a 4–6 px inner highlight to integrate with the UI.
- **Aspect ratios:** 16:9 for event covers, 4:5 for member portraits, 1:1 for avatars.

### Motion
- **Easing:** `cubic-bezier(0.2, 0.8, 0.2, 1)` (a confident ease-out). Same curve used everywhere for consistency.
- **Durations:** 120 ms (hover/press), 200 ms (panel open, dropdown), 280 ms (route change, modal), 400 ms (toast).
- **Personality:** subtle. Translates and fades, *no bounces*, no spring overshoot. The product should feel quick and grown-up.
- **Loading:** skeleton blocks at 8% surface contrast, shimmering left-to-right every 1.4 s.

### Interaction states
- **Hover (buttons):** background darkens 4% (primary) or lightens 2% (ghost). Never a color hue shift.
- **Press (buttons):** translates down 1 px, shadow softens. No scale shrink.
- **Hover (cards):** shadow grows by half a step. No translate.
- **Focus:** the 2 px primary-blue ring described above. Visible on keyboard only, suppressed for mouse via `:focus-visible`.
- **Disabled:** opacity 0.45, cursor `not-allowed`, no hover state.

### Transparency & blur
- **Modals:** scrim `rgba(11, 16, 32, 0.4)` light / `rgba(0, 0, 0, 0.6)` dark — no blur.
- **Sticky toolbars:** `backdrop-filter: blur(10px) saturate(120%)` over a 70% surface tint. Used sparingly; only when content scrolls *under* a header.
- **Avatars stacked:** white ring (or surface-color ring in dark mode) at 2 px between overlapping avatars.

### Layout rules
- **Sidebar:** fixed 256 px expanded, 64 px collapsed. Always visible on desktop ≥ 1024 px. Hidden behind a sheet on mobile.
- **Top bar:** 56 px tall, sticky, holds global search + notifications + avatar.
- **Mobile bottom nav:** 64 px tall (+ safe area inset), 5 items max.
- **Max content width:** 1280 px centered for marketing pages; full-bleed for app screens (the sidebar provides the rail).

---

## ICONOGRAPHY

DiChurch uses **Lucide** (https://lucide.dev) — a clean, open-source icon set with
consistent 1.5-px strokes and 24×24 grid. It pairs well with Manrope
and matches the calm/modern voice we want.

- **Stroke weight:** 1.5 px (Lucide default). Never re-render at thicker strokes.
- **Size scale:** 14 / 16 / 18 / 20 / 24 px. Default is 18 px in buttons, 20 px in nav items.
- **Color:** always inherits `currentColor`. Filled or 2-tone variants are not used.
- **No emoji as UI iconography.** Birthdays / celebrations use small gold-tinted Lucide glyphs (`gift`, `cake`) rather than 🎂.
- **No crosses, no doves, no religious iconography in chrome.** Ministry categories rendered with neutral glyphs (`music` for louvor, `book-open` for ensino, `users` for grupos).
- **Logo glyph** (the only proprietary asset) lives in `assets/logo.svg` — a circular monogram pairing a "D" with a soft chevron, in primary blue with a single gold spark.

Lucide is loaded from CDN (https://unpkg.com/lucide@latest) in all UI kit examples; downloading the full icon set into the repo is unnecessary. Document any substitutions in the relevant UI kit README.

---

## How to use this system

1. Read `colors_and_type.css` — that's the source of truth for all tokens.
2. Browse `preview/` (the Design System tab renders these as cards).
3. Open a UI kit in `ui_kits/<product>/index.html` for a working reference of the product.
4. When designing new screens, copy components from a kit rather than redrawing.
5. If a token doesn't exist, **add it to `colors_and_type.css` first**; do not introduce raw hex codes into UI files.
