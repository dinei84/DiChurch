# DiChurch · Component Library

A biblioteca oficial de componentes do produto. Não é uma exploração — é a
**fundação que a engenharia vai implementar**.

## Como navegar

Abra `index.html`. O shell tem:
- Sidebar à esquerda com todas as categorias e componentes
- Toggle de **light / dark** no topo (todos os componentes renderizam nos dois modos)
- Busca `⌘K` por componente
- Hash routing: cada categoria/componente tem URL própria (`#/buttons`, `#/inputs/text`, etc) — fácil de compartilhar

## Filosofia

1. **Component-first.** Cada componente é independente, com props claras.
2. **Tokens, nunca hex.** Tudo deriva de `colors_and_type.css`. Trocar um token muda o sistema.
3. **Estados como cidadãos.** Loading, error, empty, disabled — desenhados, não improvisados.
4. **Dark mode é nativo.** Não é uma camada, é uma decisão de token.
5. **Acessível por padrão.** Foco visível, atalhos de teclado, labels associados, contraste WCAG AA.
6. **pt-BR com tom.** Sentence-case, copy calma e prática (ver brand bible).

## Estrutura técnica

| Arquivo | Conteúdo |
|---|---|
| `library.css` | Classes utilitárias dos componentes (.btn, .input, .badge…). Usa as variáveis de `colors_and_type.css`. |
| `primitives.jsx` | Wrappers React. Pequenos, prop-driven, sem mágica. Mapeiam props → className. |
| `shell.jsx` | Layout da documentação: sidebar, topbar, dark toggle, router. |
| `page-*.jsx` | Uma página por categoria. Cada página mostra **anatomia + variantes + estados + uso + acessibilidade**. |

## Para engenharia (futuro)

A camada CSS já está pensada para virar `@layer components` em Tailwind, ou
classes shadcn-like. Os primitivos React saem direto para um pacote npm com
mudanças mínimas (substituir inline → tokens e adicionar TypeScript).

## Categorias

| # | Categoria | Status |
|---|---|---|
| 01 | Overview | ✅ |
| 02 | Foundations | ✅ |
| 03 | Buttons | ✅ |
| 04 | Inputs | ✅ |
| 05 | Selection | ✅ |
| 06 | Display | ✅ |
| 07 | Navigation | ✅ |
| 08 | Feedback | ✅ |
| 09 | Overlay | ✅ |
| 10 | Data | ✅ |
| 11 | Communication | ✅ |

Iteração contínua. v1.0 completa — 11 categorias documentadas com anatomia, variantes, estados, composições reais, regras de uso e acessibilidade.
