# DiChurch Auth — UI Kit

Four authentication screens that come before the main app. Stacked on a single
canvas so you can review the whole onboarding flow at once.

## Files
- `index.html` — canvas with all four screens.
- `screens.jsx` — `LoginScreen`, `SignupScreen`, `OnboardingScreen`, `ChurchSelectScreen` + shared `AuthShell` / `AuthInput` / `AuthBtn`.

## Screens
1. **Login** — e-mail + senha, lembrar de mim, esqueci senha, Google SSO.
2. **Cadastro da igreja** — primeira-vez, com 14 dias grátis hook.
3. **Onboarding (etapa 2/3)** — escolha de ministérios; mostra stepper, multi-select pattern.
4. **Seleção de igreja** — para usuários multi-tenant (líder em mais de uma igreja).

Each screen uses the same split-card pattern: a gradient hero with brand voice on
one side, the form on the other. The hero side swaps left/right between screens
to add variety without diverging from the system.
