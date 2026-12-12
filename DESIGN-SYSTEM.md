# Design System — DevConverge LATAM HER 2026

Sistema visual oficial das telas do evento, extraído do PowerPoint de
abertura (`DevConverge_LATAM_HER_2026_Abertura.pptx`) e aplicável a
credenciamento, abertura, intervalos, divulgação de parceiros, sorteios,
premiação do Ideathon e encerramento.

> **Observação:** o site do evento (`devconvergeher/`) usa uma paleta
> ligeiramente diferente (vinho `#98253a`, accent `#c92a2a`, papel
> `#fffcfb`). Este design system segue o PowerPoint oficial, que é a
> referência das projeções. Se a identidade for unificada no futuro,
> basta ajustar os tokens em `styles.css > :root`.

## 1. Paleta oficial

### Cores de marca

| Token | HEX | Uso |
|---|---|---|
| `--red` | `#FF272B` | Cor primária: barras, eyebrow, destaques, selos, números |
| `--red-soft` | `#FCE7E7` | Fundo suave para números de itens e ícones de check |
| `--dark` | `#111111` | Fundo escuro oficial (capa e encerramento) |

### Neutros

| Token | HEX | Uso |
|---|---|---|
| `--bg` | `#F8F6F1` | Fundo claro dos slides de conteúdo |
| `--card` | `#FFFFFF` | Superfície de cartões e QR Codes |
| `--card-soft` | `#F2EFEB` | Superfície secundária |
| `--ink` | `#202020` | Texto principal |
| `--gray` | `#5D5956` | Texto secundário |
| `--line` | `#E4DED7` | Bordas, divisórias e linhas finas |

### Texto sobre fundos escuros e sobre o vermelho

| Token | HEX | Uso |
|---|---|---|
| `--text-on-dark` | `#FFFFFF` | Texto sobre `--dark` e `--red` |
| `--text-on-dark-soft` | `#E4DFDA` | Texto de apoio sobre `--dark` |
| `--text-on-dark-faint` | `#E7E2DD` | Data/local sobre `--dark` |
| `--text-on-dark-dim` | `#C9C4C0` | Texto terciário sobre `--dark` |

### Superfícies escuras de parceiros

| Token | HEX | Uso |
|---|---|---|
| `--dark-card` | `#242424` | Cartão de parceiro de marca escura |
| `--dark-card-line` | `#3B3937` | Borda do cartão escuro |

### Palco

| Token | HEX | Uso |
|---|---|---|
| `--stage-bg` | `#0c0c0c` | Fundo da janela fora da área do slide |

### Slide hiGen + HumaSynk

O slide promocional segue a mesma paleta e componentes do evento
(fundo claro, títulos em `--font-display`, cartão de QR padrão).
Os **logotipos** hiGen e HumaSynk e o **QR Code** preservam as cores e
dimensões originais do parceiro — ficam sobre um painel `--dark` para
contraste, sem filtros.

**Regras de parceiros:** nunca aplicar filtros, overlays ou mudanças de
cor em logotipos. Cartões de fundo escuro (`--dark-card`) são usados
apenas quando o logotipo do parceiro é claro.

## 2. Tipografia

Famílias (fallbacks offline, sem CDNs):

- `--font-display`: `Arial, "Segoe UI", sans-serif` — títulos e
  manchetes.
- `--font-body`: `Aptos, "Segoe UI", Arial, sans-serif` — textos.

Escala tipográfica em `cqw` (1cqw = 1% da largura do slide = 19,2 px em
1920×1080; equivalente a pt ÷ 9,6):

| Faixa | Tokens | Tamanho |
|---|---|---|
| Rodapé/micro | `--fs-footer` `--fs-label` `--fs-role` | 0,885–1,02 cqw |
| Kicker e etiquetas | `--fs-kicker` `--fs-md` `--fs-meta` | 1,04–1,46 cqw |
| Corpo em cartões | `--fs-body` `--fs-body-lg` `--fs-lede` `--fs-prose` | 1,56–1,88 cqw |
| Parágrafos | `--fs-prose-lg` `--fs-intro` | ~2 cqw |
| Títulos de itens | `--fs-item-title` `--fs-body-lg` | ~2,3 cqw |
| Títulos de seção | `--fs-title-xs` … `--fs-title-lg` | 2,5–3,54 cqw |
| Manchetes/display | `--fs-headline` `--fs-statement*` `--fs-closing-title` `--fs-ideathon-head` | 2,8–3,44 cqw |
| Display maior | `--fs-cover-name` `--fs-cover-edition` `--fs-hero` | 4,06–7,40 cqw |

Todos os tokens estão definidos em `styles.css > :root`. Não usar
`font-size` literal dentro dos slides.

## 3. Composição

- **Slide:** 16:9, 13,333 × 7,5 pol (`--slide-w`, `--slide-h`),
  referência 1920×1080. Todos os elementos usam unidades `cqw`, que
  escalam proporcionalmente em tela e em PDF.
- **Margem lateral padrão:** `--slide-margin-x` = 5,55 cqw; largura útil
  `--slide-content-w` = 88,95 cqw.
- **Cabeçalho padrão** (slides de conteúdo): eyebrow `--fs-kicker` em
  `--red` maiúsculas + título `.slide-title` em `--font-display`.
- **Rodapé padrão:** apenas a paginação discreta `NN / 16` em
  `--fs-footer`/`--gray`, à direita.
- **Cartões:** `--card` com borda `--line` e `--radius-card` (1,2 cqw);
  variantes `--dark-card` para parceiros de marca escura.
- **Raios:** `--radius-xs` 0,6 · `--radius-sm` 1,0 · `--radius-card`
  1,2 · `--radius-lg` 1,6 (cqw).
- **Fundos:** claro `--bg` para conteúdo; escuro `--dark` apenas para
  capa e encerramento (unidade visual preservada).
- **Fotografias:** `object-fit: cover` em círculo para pessoas;
  logotipos sempre `object-fit: contain`, sem distorção e sem filtros.

## 4. Hierarquia visual

1. Display/hero (percentuais, capa) — `--fs-hero` a `--fs-cover-edition`
2. Manchete do slide — `--fs-title*` a `--fs-statement*`
3. Título de seção — `--fs-title-xs` a `--fs-title-sm`
4. Item/card — `--fs-item-title`, `--fs-body-lg`
5. Apoio — `--fs-prose`, `--fs-lede`, `--fs-body`
6. Meta/rodapé — `--fs-meta` a `--fs-footer`

Contraste mínimo observado na projeção: texto `--ink`/`--gray` sobre
`--bg`/`--card` e `--text-on-dark` sobre `--dark`/`--red` — todos acima
de 4,5:1.

## 5. Como reutilizar

- Novas telas: usar `<section class="slide">` (conteúdo) ou
  `.slide.slide--dark` (fundo escuro) + `.kicker`, `.slide-title`,
  `.slide-foot` para o padrão de cabeçalho/rodapé.
- Novas cores só devem entrar em `:root` se fizerem parte da identidade;
  derivados de `--red`/`--dark`/neutros existentes.
- Novos tamanhos de texto devem entrar na escala `--fs-*`, não como
  valores literais.
