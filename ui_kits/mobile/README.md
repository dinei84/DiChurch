# DiChurch Mobile — UI Kit

Comprehensive iOS-framed mobile UI kit covering the four high-value flows for a
member-facing church management app: **Home / Escalas / Comunicação / Membros**.
Built side-by-side on a single design canvas with a **navigable prototype** at
the top so you can tap through real interactions.

## How to use
1. Open `index.html`. The page is a pan/zoom canvas.
2. The first artboard is the **protótipo navegável** — tap chips beneath the phone or interact directly:
   - Tap the notification banner on Início → opens schedule detail
   - Tap **Confirmar presença** → bottom sheet → submit → toast
   - Tap **Recusar** → reason picker + auto-suggested substitute → toast
   - Bottom nav switches between Início, Escalas, Pessoas, Mural, Eu
   - Use "Conflitos (líder)" pill to jump straight to the leader-side conflict view
3. Drag/scroll to see the flat artboards organized by flow.

## Files
| File | What it is |
|---|---|
| `index.html` | Loads React + every JSX file. |
| `ios-frame.jsx` | iOS device chrome (starter component). |
| `mobile-components.jsx` | Shared primitives: `MAv` (avatar), `MTag`, `MBtn`, `MTopBar`, `MBottomNav`, `MFAB`, `MSheet` (bottom sheet), `MToast`, `MNotificationBanner`, `MSection`, `MCard`, `MPhone` (phone shell). |
| `MobileHome.jsx` | Dashboard resumido: hero card, KPIs, atalhos, agenda do dia, aniversariantes, mural preview. |
| `MobileSchedules.jsx` | Lista + detalhe + sheets de confirmar/recusar + tela de conflitos do líder. |
| `MobileCommunication.jsx` | Canais (com prioridade), thread de canal com reactions/thread/pinned, reply thread, DMs com anexos, sheet de anexar. |
| `MobileMembers.jsx` | Lista busca/filtros, perfil expandido com timeline, wizard de onboarding 3 passos. |
| `InteractivePhone.jsx` | State machine que conecta os fluxos no protótipo navegável. |
| `MobileApp.jsx` | Layout do canvas com todas as artboards. |

## Padrões mobile aplicados
- **Bottom nav** com badges e safe-area inset
- **Bottom sheet** drag-handle, scrim, slide-up animation
- **Floating action button** com shadow tintada
- **Notification banner** estilo iOS sobre a status bar
- **Toast** com cor de status + action (Desfazer)
- **Long-press** mostra picker de reações + menu de ação
- **Optimistic UI**: ao confirmar, volta direto e mostra toast com Desfazer
- **Pull-to-refresh** visual (skeleton state nas listas)
- **Step indicator** com barra de progresso no onboarding
- **Smart suggestions**: ao recusar, sistema sugere substituto automaticamente
- **Conflict resolution**: severidade por cor + ações inline por conflito

## Reuses data from web_app
Members, eventos, schedules, comunicados — todos vêm de `ui_kits/web_app/data.jsx`
para manter consistência entre desktop e mobile.
