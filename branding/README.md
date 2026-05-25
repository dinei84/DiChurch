# Branding — 4 direções de identidade

Exploração paralela de 4 sistemas completos de identidade para DiChurch. Cada
direção contém **brand sheet + login + dashboard + mobile**, então você pode
comparar não só a logo, mas como cada identidade se aplica num produto real.

## Como navegar
Abra `index.html`. É um canvas com pan/zoom. Cada direção é uma seção horizontal
de 4 artboards. Clique em qualquer artboard para ver em fullscreen (← → para
navegar entre artboards da seção, Esc para sair).

## As 4 direções

### 01 · Minimalista premium
**Referências:** Linear, Vercel, Stripe, Arc.
**Personalidade:** sério, executivo, caro, preciso.
**DNA:** monocromático preto/branco com **um único acento bronze** (#B79965).
Tipografia Geist editorial. Hairline borders. Atalhos de teclado visíveis (⌘K).
Wordmark "DiChurch" em sentence case.
**Para:** igrejas que querem transmitir maturidade institucional, sem floreios.

### 02 · Humano e acolhedor
**Referências:** Headspace, Calm, Mailchimp (warmth era), Airbnb early.
**Personalidade:** amigável, calmo, comunidade, hospitalidade.
**DNA:** paleta **terracota + saje + mel** sobre creme. Tipografia DM Serif
Display nos títulos (italic opcional). Cantos generosos (16-22 px). Botões com
sombra "pressionada". Toque sutil de emoji nos labels.
**Para:** igrejas que valorizam acolhimento, vida em grupo, calma pastoral.

### 03 · Produtividade SaaS moderna
**Referências:** Notion, Linear, ClickUp, Asana.
**Personalidade:** rápido, ferramenta de trabalho, denso mas arejado.
**DNA:** **indigo + mint** sobre cinza. Wordmark **lowercase** "dichurch". Mark
de grid 2×2 com uma célula viva. JetBrains Mono em todo dado. Inbox-style
"Hoje" como home. Atalhos de teclado expostos.
**Para:** igrejas que tratam a operação como produto — múltiplos voluntários,
muitos eventos, fluxo intenso.

### 04 · Comunidade + tecnologia
**Referências:** Discord, Notion communities, Spotify, fintech moderna.
**Personalidade:** vibrante, ao vivo, conectada, energética.
**DNA:** gradiente **azul → teal → coral** como assinatura. Mark de 3 nós
conectados. Sombras coloridas em botões. Badges "ao vivo" piscando. Múltiplas
filiais visíveis no produto. Tipografia Outfit + Sora.
**Para:** igrejas grandes ou multi-filiais com presença digital forte;
transmissões ao vivo, comunidade online.

## O que cada brand sheet mostra
- Logo em 4 lockups (light, dark, primary, accent)
- Favicons 16 / 32
- Paleta de 10 swatches com hex + nomes
- Especimen tipográfico (display + body + mono)
- Componentes (botões, input, badges, card)
- DNA em 5 bullets
- Descrição de motion (easing + duração)

## Arquitetura
| Arquivo | Conteúdo |
|---|---|
| `index.html` | Canvas que carrega tudo. |
| `shared.jsx` | Componente `BrandSheet` reutilizado por todas as direções. |
| `Direction1_Minimal.jsx` | Tokens + brand sheet + login + dashboard + mobile da direção 1. |
| `Direction2_Human.jsx`   | Idem direção 2. |
| `Direction3_Productivity.jsx` | Idem direção 3. |
| `Direction4_Community.jsx` | Idem direção 4. |

## Como decidir
Pra escolher, pense em três eixos:

1. **Quem é o público?** Pastores e líderes mais formais (D1, D3) vs voluntários e ministério kids/jovens (D2, D4).
2. **Igreja pequena ou grande?** D2 escala bem em qualquer tamanho; D4 brilha mais com 3+ filiais e operação online.
3. **Sensação?** Calma e cuidado (D2) · controle e eficiência (D1/D3) · energia e conexão (D4).

**Ninguém precisa ser uma só.** Você pode misturar — por exemplo, pegar a
tipografia da D3 com a paleta da D2, ou o gradiente da D4 só na home marketing
e usar D1 limpa dentro do app.

## Próximo passo sugerido
Quando você escolher 1 (ou apontar elementos de mais de uma), eu refatoro o
**design system** + **UI kits** inteiros (`colors_and_type.css`, web app,
mobile) para usar a identidade escolhida em produção.
