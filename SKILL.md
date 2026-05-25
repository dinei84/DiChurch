---
name: dichurch-design
description: Use this skill to generate well-branded interfaces and assets for DiChurch, a Brazilian SaaS for church management — production code or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# DiChurch Design Skill

Read the `README.md` file within this skill first — it contains the brand voice,
visual foundations, content fundamentals, and iconography rules. Then explore the
rest of the files:

- `colors_and_type.css` — design tokens (color, type, spacing, radii, shadows, motion).
  Source of truth. Import this in any HTML you produce.
- `assets/` — logos and brand glyphs.
- `preview/` — small reference cards (color swatches, type specimens, components).
- `ui_kits/web_app/` — desktop SaaS UI kit (7 pages: Dashboard, Membros, Escalas, Eventos, Comunicação, Financeiro, Configurações). React + inline Babel.
- `ui_kits/mobile/` — mobile UI kit on iOS frames (4 screens).
- `ui_kits/auth/` — authentication flows (Login, Cadastro, Onboarding, Seleção de igreja).

## How to use

- If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets
  out and create static HTML files. Always start by `@import`'ing `colors_and_type.css`
  so your output picks up the tokens automatically.
- If working on production code, lift the React primitives from `ui_kits/web_app/components.jsx`
  as a starting point and read the rules in `README.md` to become an expert in
  designing with this brand.
- The product is Brazilian Portuguese (**pt-BR**) and the voice is **calm, warm,
  inclusive of all denominations**. Use the **você** form. Sentence case for UI.
  No emoji in chrome. No religious clichés.
- If the user invokes this skill with no other guidance, ask what they want to
  design (a new screen? a marketing page? a deck for investors?), ask clarifying
  questions about audience and ministry context, and act as an expert designer
  who outputs HTML artifacts _or_ production code, depending on the need.

## Brand essentials (cheat sheet)

- **Primary:** `#4F46E5` (modern indigo)
- **Accent:** `#10B981` (mint, productivity)
- **Warm:** `#F59E0B` (amber, humanization — used sparingly for community moments)
- **Type:** Manrope (UI) + JetBrains Mono (numeric/code)
- **Icons:** Lucide, 1.5 px stroke, currentColor, no emoji
- **Radii:** 8 px (controls), 12 px (cards), 999 px (chips)
- **Motion:** `cubic-bezier(0.16, 1, 0.3, 1)`, 120/200/280 ms — no bounces

## What's missing (flag to user)

- **Logo** is a placeholder (D-monogram). Replace with real artwork when available.
- **Fonts** are loaded from Google Fonts CDN; download `.woff2` into `fonts/` if you need offline.
- **No real photography**. Member portraits use deterministic colored avatars with initials.
- **No slide template** — `slides/` was not created (no template was attached).
