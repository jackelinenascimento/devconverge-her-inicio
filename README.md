# DevConverge LATAM HER 2026 — Apresentação de abertura

Apresentação HTML 16:9 (1920×1080) reconstruída a partir do PowerPoint
`DevConverge_LATAM_HER_2026_Abertura.pptx`, com textos revisados em
português brasileiro e identidade visual preservada.

## Como abrir

Abra `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox).
Nenhuma instalação ou conexão com a internet é necessária — todos os
recursos são locais.

## Navegação

- `→` / `↓` / `Page Down` / `Espaço`: próximo slide
- `←` / `↑` / `Page Up`: slide anterior
- `Home`: primeiro slide · `End`: último slide
- `F`: entrar/sair da tela cheia
- Botões `‹` `›` `⛶` no canto inferior direito
- Deslize horizontalmente na tela touch

## Exportar o PDF novamente

Requer Node.js e Google Chrome instalado:

```bash
npm install
node scripts/export-pdf.mjs
```

O script gera:

- `output/DevConverge-LATAM-HER-2026-Abertura.pdf` — 16 páginas, uma por
  slide, no formato 16:9, com fundos e cores preservados.
- `output/screenshots/slide-XX.png` — captura de cada slide para revisão.

## Estrutura

```
index.html            16 slides em <section class="slide">
styles.css            design system em tokens CSS (cores, tipografia, layout 16:9)
DESIGN-SYSTEM.md      paleta oficial, regras tipográficas e padrões de composição
ROTEIRO-ABERTURA.md   fala sugerida para os 16 slides (abertura de até 15 min)
REVISAO.md            registro de correções, validações e decisões
backup/               PDF, screenshots e contact sheet da versão anterior
presentation.js       navegação por teclado, botões, tela cheia
assets/               fotos, logotipos e QR Codes oficiais
scripts/export-pdf.mjs  exportação para PDF via Playwright/Chromium
output/               PDF final, screenshots e contact sheet de validação
```
