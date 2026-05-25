# DiChurch · Onboarding Flow

O primeiro fluxo real que o cliente vê. Do clique em "criar conta" até estar no painel.

## Como rodar

Abra `index.html`. O fluxo é completamente navegável. Use o **DEMO ▢/5** no canto inferior direito para pular entre etapas — todo o estado fica em `localStorage`, então refresh não perde nada.

## Os 5 passos

| # | Tela | O que acontece |
|---|---|---|
| 1 | **Signup** | Split-screen — testimonial à esquerda, form à direita. OAuth (Google/Microsoft) mockado. Email + senha com validação ao vivo e password strength. |
| 2 | **Criar igreja** | Nome (auto-slug com checagem de disponibilidade), cidade + UF, tamanho aproximado (sugere ministérios). |
| 3 | **Ministérios** | Grid de cards selecionáveis. Defaults marcados conforme o tamanho da igreja. Cada um usa sua cor do design system. |
| 4 | **Convites** | Chip input — paste múltiplos e-mails de uma vez. Role selector inline (admin/líder/voluntário). Pode pular. |
| 5 | **Success** | Animação spring no checkmark, recap do setup, 3 próximos passos sugeridos. |

## UX patterns aplicados

- **Salvamento automático**: pill mint pulsante em todos os passos (estado real, persistido em localStorage).
- **Contextual help**: botão "Ajuda" no topbar abre drawer com explicação do passo atual.
- **Defaults inteligentes**: ministérios sugeridos automaticamente baseados no tamanho da igreja; UF default SP; subdomain gerado do nome.
- **Validação ao vivo**: slug check com loading, password strength bars, email format.
- **Optimistic UI**: signup mostra "Criando sua conta" durante 700ms de "envio".
- **Atalho de teclado**: ⌘↵ continua para o próximo passo quando habilitado.
- **Motion**: fade-up de 8px ao trocar passo (--ease-out 280ms).

## Validações

A library foi validada em fluxo real e provou cobertura suficiente para:
- Field / Input / com leading icon / com error / com success / com prefix-suffix
- Button (primary, secondary, ghost, lg, xl)
- Progress, Spinner, Badge, Avatar, Chip, Alert, Divider
- Drawer (help)
- Card variants

**O que faltou na library e está pendente:**
- Select customizado (usei `<select>` nativo estilizado)
- Drag-drop zone para upload de logo (Step 2 não implementado)
- Toast (não usei nesse fluxo — feedback ficou inline)
- Stepper/Progress visual mais elaborado (atual é só Progress horizontal)

## Responsividade

- **≥ 960px**: split-screen no signup, layout completo
- **600-960px**: signup vira coluna única (aside vira topo), grid de ministérios vira 1 coluna
- **< 600px**: card ocupa borda-a-borda, testimonial some, type ramp escala
