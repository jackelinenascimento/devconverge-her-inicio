# Revisão — Apresentação de abertura DevConverge LATAM HER 2026

Data da revisão: 11 de dezembro de 2026 (véspera do evento).

## Escopo

- Fonte principal: `DevConverge_LATAM_HER_2026_Abertura.pptx` (15 slides)
  e `hiGen-HumaSynk.pptx` (slide promocional já incorporado ao deck).
- Resultado: `index.html` com **16 slides** (foi adicionado o slide de
  benefício Tech Leads Club, pedido posteriormente) e PDF com **16 páginas**.

## Correções ortográficas e de texto

O PowerPoint original continha vários caracteres `?` no lugar de letras
acentuadas, travessões e símbolos (falha de codificação na geração do
documento). Todas as ocorrências foram reconstruídas:

| Original (corrompido) | Corrigido |
|---|---|
| `S?o Paulo`, `espa?o`, `conex?o`, `premia??es`, `ORGANIZA??O`, `CRIA??O`, `EXPERI?NCIAS`, `PR?TICA`, `R?PIDO`, `ESPA?O`, `C?digo`, `Caf?`, `Benef?cio`, `incr?vel`, `m?o`, `d?vidas`, `n?s`, `todos n?s` etc. | acentuação restaurada em todo o deck |
| `01 ? O DEVCONVERGE LATAM` (eyebrow) | `01 · O DEVCONVERGE LATAM` (separador `·`) |
| `12 DE DEZEMBRO DE 2026 ? SÃO PAULO` | `12 DE DEZEMBRO DE 2026 · SÃO PAULO` |
| `visibilidade ?s mulheres` | `visibilidade às mulheres` |
| `? equipe de voluntariado` | `À equipe de voluntariado` |
| `? constru?do por` | `é construído por` |
| `Agradecimento especial ? Universidade ... apoio ? realiza??o` | `à Universidade ... apoio à realização` |
| Ícone `?` nos círculos das orientações | `✓` (check) |

Outros ajustes de texto:

- `Casa do C?digo` → `Casa do Código` (acento restaurado em todos os slides).
- `Monica Hillman` mantido sem acento por não haver confirmação do nome
  completo com acento; demais nomes próprios preservados como no original.
- Título do slide de acessos mantido; URLs preservadas integralmente.

## Melhorias de layout

- Todos os slides recriados em HTML/CSS com proporção 16:9 exata
  (1920×1080 de referência), usando unidades `cqw` para escala perfeita
  em tela e no PDF.
- Paleta e tipografia extraídas do PPTX: fundo `#F8F6F1`, vermelho
  `#FF272B`, títulos Arial, corpo Aptos/Segoe UI; slides de capa e
  encerramento em `#111111`; slide hiGen inicialmente com Inter/rosa, depois integrado à paleta do evento (rodada de refinamento).
- Slides de conteúdo padronizados: barra vermelha + eyebrow, título,
  rodapé com data/local e numeração `NN / 16`.
- Logotipos e fotos oficiais reutilizados sem redesenho; os PNGs dos
  patrocinadores foram extraídos do próprio PPTX para preservar a versão
  correta para fundo claro ou escuro.
- Slide do voluntariado redesenhado sem fotografia (confirmado que não
  existe foto do grupo): o antigo espaço "ESPAÇO RESERVADO / FOTO
  COLETIVA DO VOLUNTARIADO" foi substituído por um layout tipográfico
  com barra de destaque, mantendo o texto de agradecimento.
- QR Codes gerados localmente (sem serviços externos) para Casa do
  Código, Programação, WhatsApp e Tech Leads Club; o QR do hiGen foi
  preservado do arquivo original.

## Padronização da identidade visual

- Todo o CSS foi consolidado em tokens semânticos em `:root`
  (cores, tipografia, raios, margens, dimensões do slide). Nenhum
  hexadecimal ou tamanho de fonte literal permanece fora das
  definições — exceto os logotipos do parceiro hiGen, preservados sem filtros.
- A paleta segue o PowerPoint oficial (`#FF272B`, `#F8F6F1`, `#111111`,
  neutros `#202020/#5D5956/#E4DED7`). Observação: o site do evento usa
  paleta levemente diferente (vinho `#98253a`); registrado em
  `DESIGN-SYSTEM.md` para decisão futura de unificação.
- Contact sheet gerado em `output/contact-sheet.png` (16 miniaturas).
  Verificação automatizada de cor dominante por slide: fundos `#F8F6F1`
  nos slides de conteúdo e `#111111` nos slides 1 e 16 (após a refinação, o slide hiGen usa fundo claro),
  com acento vermelho presente onde esperado.
- Após a tokenização, o PDF foi regerado e comparado pixel a pixel com
  a versão anterior: diferença nula (idêntico), confirmando que a
  padronização não alterou o design.

## Inclusão solicitada após a análise

- **Slide 9 — Benefício Tech Leads Club**: criado com o mesmo padrão do
  slide da Casa do Código, com selo "10% DE DESCONTO", QR Code para
  `https://app.techleads.club/r/KECGP9pQ?utm_source=copy&utm_medium=referral&utm_content=infica-o-comunidade`
  e descrição "comunidade voltada a profissionais de tecnologia sênior".
  Numeração dos eyebrows e rodapés ajustada (16 slides).

## Informações que não puderam ser confirmadas

- **Local do evento**: o briefing citava "Universidade Anhanguera
  Morumbi", mas o PowerPoint, o site do evento e o logotipo oficial
  (`anhembi-morumbi.svg`) usam consistentemente **Universidade Anhembi
  Morumbi — Unidade Mooca**. Adotou-se "Anhembi Morumbi" por ser a fonte
  oficial. Confirmar com a organização se a divergência foi intencional.
- **Monica Hillman**: grafia sem acento mantida (possível "Mônica"); sem
  confirmação oficial.
- **Foto coletiva do voluntariado**: confirmadamente inexistente;
  slide redesenhado sem área de foto.
- O texto do slide hiGen foi reproduzido fielmente ("Encontre sua próxima
  vaga..."), pois faz parte do material promocional oficial.

## Testes realizados

- **Navegação**: setas, Page Up/Down, Espaço, Home, End, botões e swipe
  testados via Playwright — contador `1 / 16` → `16 / 16` correto em
  todos os caminhos.
- **Tela cheia**: Fullscreen API presente e botão funcional.
- **Layout**: varredura automática de todos os slides em 1920×1080 —
  nenhum elemento fora da área do slide, nenhuma imagem quebrada, nenhum
  texto transbordando seu contêiner.
- **QR Codes**: os 5 QR Codes foram decodificados com OpenCV
  (`QRCodeDetector`) e conferem com as URLs oficiais:
  - `casadocodigo.com.br` → `https://www.casadocodigo.com.br/` ✓
  - Programação → `https://devconvergeher.netlify.app/#programacao` ✓
  - WhatsApp → `https://chat.whatsapp.com/HVD8O8G0d251TmFpg1uON0` ✓
  - Tech Leads Club → `https://app.techleads.club/r/KECGP9pQ?...` ✓
  - hiGen/HumaSynk → `https://higen.io/offer/humasynk` ✓
- **PDF**: 16 páginas, cada uma exatamente 16:9 (960×540 pt), sem
  páginas em branco, fundos coloridos preservados
  (`print-color-adjust: exact`), controles de navegação ocultos.
  Comparação pixel a pixel entre screenshots HTML e páginas do PDF:
  diferença média ≈ 2/255 (apenas antialiasing do rasterizador).

## Limitação da validação

O ambiente não permitiu inspeção visual direta das imagens pelo agente.
A validação visual foi feita por verificações automatizadas de geometria,
carregamento de imagens, decodificação de QR Codes e diff de pixels
entre HTML e PDF. Recomenda-se uma revisão visual rápida dos screenshots
em `output/screenshots/` e das páginas em `output/pdf-pages/` antes da
eventual projeção.

## Arquivos entregues

- `index.html`, `styles.css`, `presentation.js`
- `assets/` (fotos, logotipos, QR Codes)
- `scripts/export-pdf.mjs`
- `output/DevConverge-LATAM-HER-2026-Abertura.pdf` (16 páginas)
- `output/screenshots/` e `output/pdf-pages/`
- `README.md`, `REVISAO.md`
## Rodada de refinamento para abertura de 15 minutos

Segunda revisão, focada em comunicação e redução de redundância:

- **Capa**: mantidos logo oficial, data e local ("Universidade Anhembi
  Morumbi — Unidade Mooca"); mensagem de boas-vindas preservada.
- **Slide 2**: descrição simplificada; números decorativos dos três
  pilares removidos (não representam ordem).
- **Slide 3**: nova mensagem principal "Organizado e protagonizado por
  mulheres. Aberto a todas as pessoas."; removidos bloco lateral, badge
  e barra decorativa que repetiam "aberto a todas as pessoas".
- **Slide 4**: título "Quem faz acontecer" + "Diferentes trajetórias,
  um propósito em comum."; removida a palavra "ORGANIZAÇÃO" repetida sob
  cada foto.
- **Slide 5**: título passa a ser a manchete "Grandes eventos são
  construídos por muitas pessoas." e o texto amplia o agradecimento a
  palestrantes, mentoras e facilitadoras (composição tipográfica, sem
  foto — confirmadamente inexistente).
- **Slide 6**: novo título "Comunidades que se conectam e transformam.";
  cards e bordas removidos; nomes suprimidos nos logotipos que já são
  wordmarks — mantidos apenas sob "Estatidados" e "Comunidade de
  Estatística", por serem emblemas sem texto evidente.
- **Slide 7**: novo título "Obrigada por acreditarem nesta iniciativa!";
  cards removidos; nomes suprimidos onde o logotipo já é legível
  (mantidos sob 3dcomtech, Lovable e Dasa por serem marcas menos
  evidentes); logotipo da Anhembi removido do grid e substituído pelo
  agradecimento textual pela disponibilização do espaço.
- **Slide 8 (Casa do Código)**: removidos nome da editora e endereço do
  site dentro do cartão (o endereço externo foi mantido uma única vez);
  percentual e cupom seguem como foco.
- **Slide 9 (Tech Leads Club)**: removidas repetições de marca/endereço;
  descrição atualizada para "comunidade com foco em liderança técnica,
  desenvolvimento de carreira e troca de experiências entre
  profissionais de tecnologia".
- **Slide 10 (hiGen + HumaSynk)**: slide convertido de fundo escuro para
  fundo claro do evento; logotipos do parceiro preservados sobre painel
  escuro; informações promocionais, QR Code e endereço mantidos; link do
  endereço agora clicável.
- **Slide 11**: numeração dos cards substituída por ícones temáticos
  (microfone, pessoas, ferramenta, lâmpada, estande, conexões, presente);
  novo texto de incentivo à exploração das atividades.
- **Slide 12 (Ideathon)**: título passa a ser "Grandes soluções começam
  com boas ideias."; destaque "Todas as pessoas podem participar!";
  logotipo e parceria WoHackers preservados.
- **Slide 13 (Workshop)**: título "Vamos colocar a mão na massa?"; selo
  "20 vagas disponíveis"; as duas etapas numeradas foram unificadas na
  orientação única de retirada do ticket; sala e lista de espera não
  informadas.
- **Slide 14**: título "Vamos construir uma ótima experiência juntos!";
  orientações objetivas, incluindo "Em caso de desrespeito, procure a
  equipe de organização."
- **Slide 15**: QR Codes mantidos com destaque equivalente; URLs
  transformadas em links clicáveis (funcionais no HTML e no PDF).
- **Slide 16**: mensagem principal, complementar e finalização
  "Um excelente evento para todos nós!"; logo oficial mantido.
- **Transversal**: removidas barras decorativas (capa, slide 3,
  encerramento), numerações sem função, rodapés com data/cidade
  repetidos (restou apenas a paginação discreta `NN / 16`) e excesso de
  cartões.

**Backup**: a versão anterior (PDF, screenshots e contact sheet) está em
`backup/`. Os arquivos-fonte anteriores à refinação não estavam em
controle de versão; o PDF anterior é o registro fiel do estado anterior.

**Novo arquivo**: `ROTEIRO-ABERTURA.md` com fala sugerida para os 16
slides (até 15 minutos).

## Ajustes pontuais (rodada 3)

- **Capa**: confirmado por análise de pixels que o logotipo oficial já
  contém "HER" em destaque e o wordmark "DevConverge LATAM"; removidos
  os textos "DEVCONVERGE" e "LATAM HER 2026" que duplicavam a marca.
  Boas-vindas, data e local preservados e reposicionados.
- **Slide 3**: título "Por que HER?" recuperado; a mensagem "Organizado
  e protagonizado por mulheres. Aberto a todas as pessoas." mantida como
  destaque tipográfico (segunda linha em vermelho).
- **Slide 4**: subtítulo agora identifica as cinco pessoas como
  "organizadoras do DevConverge LATAM HER".
- **Slide 7**: logotipo oficial da Anhembi Morumbi recolocado junto ao
  agradecimento especial, aparecendo uma única vez no slide.
- **Slide 9**: descrição restaurada ao público-alvo original —
  "comunidade voltada a profissionais de tecnologia sênior"; benefício
  de 10% e QR de indicação mantidos.
- **Slide 12**: título "Ideathon" recuperado; "Grandes soluções começam
  com boas ideias." virou mensagem complementar em destaque.
- **Kickers**: numeração "NN ·" removida de todos os subtítulos;
  permanece apenas o nome da seção. Paginação `NN / 16` mantida no
  rodapé.
- **Marca discreta**: logotipo oficial adicionado ao rodapé de todos os
  slides de conteúdo (capa e encerramento já possuíam o logo em destaque).
- **Benefícios**: verificada a consistência entre Casa do Código, Tech
  Leads Club e hiGen — mesmo grid (conteúdo à esquerda, cartão de QR à
  direita na mesma geometria `.benefit-card`), títulos e posições de QR
  alinhados.

Validação repetida: 16 slides sem overflow, 16 páginas PDF 960×540 pt,
contact sheet regenerado.

## Ajustes pontuais (rodada 4 — véspera do evento)

- **Capa**: substituído o pôster promocional (`devconverge-her.png`,
  um card de divulgação com CTA "Garanta seu lugar" e fotos) por
  composição tipográfica nativa: eyebrow "DevConverge LATAM 2026 ·
  Edição especial" com chevrons e régua vermelhos, "HER." gigante em
  Arial Black com ponto vermelho quadrado (assinatura da marca),
  tagline oficial "Feito por elas." alinhada à baseline, boas-vindas e
  data/local em bloco no rodapé do slide — incluindo dia da semana e
  horário ("Sábado, 12 de dezembro de 2026 · 9h–17h30").
- **Slide 16**: mesmo tratamento tipográfico — o pôster (com CTA e
  fotos de divulgação) foi substituído por marca "HER." reconstruída em
  texto com eyebrow e tagline. O PNG do pôster segue em uso apenas no
  rodapé discreto dos slides de conteúdo.

- **Slide 14**: adicionada faixa de alimentação abaixo do grid de
  orientações (classe `.food-note`, mesma geometria dos cards, ícone de
  café em círculo `red-soft`): "O evento oferece café de boas-vindas e
  café da tarde. O almoço é por conta de cada participante." — texto
  conforme a seção "Informações gerais" do site oficial.
- **Roteiro (slide 14)**: fala atualizada com a informação de
  alimentação e o horário de encerramento do evento (17h30).
- **Slide 6**: Café em Código reapareceu — o arquivo "assinatura-
  claro.svg" é na verdade o logo escuro (#172133/#ff8000); removida a
  caixa `community--dark` que o escondia sobre fundo preto. Fundos
  brancos dos logos removidos via `mix-blend-mode: multiply` (Café
  Bugado, leitura.dev, Estatidados, Comunidade de Estatística); logos
  com fundo escuro/colorido (Mulheres na Tech, WoHackers) ganharam
  `border-radius` como tiles. Nome "Tech Leads Club" adicionado sob o
  ícone. Grid reorganizado em 3 linhas (3–4–2): as comunidades das
  organizadoras — Café em Código, Leitura Dev, Mulheres na Tech e
  WoHackers — em destaque no centro, em cards maiores com filete
  vermelho no topo (`.community--feat`); demais comunidades acima e
  abaixo. Fala do roteiro cita o destaque primeiro.
- **Slide 7**: grid reordenado em ordem alfabética e fundo branco
  removido dos PNGs dos apoiadores (script `scripts/remove-white-bg.py`
  — originais preservados em `assets/logos/_orig/`).
- **Slide 5**: mesmo tratamento — agradecimento em três cards
  (Voluntariado, Palestras e mentorias, Facilitação) reutilizando o
  padrão `.why-card`, com o lede resumido à linha de abertura.
- **Slide 3 (valorização)**: o parágrafo de apoio virou três cards com
  barra vermelha (`.why-card`), dando peso visual aos valores da edição:
  Protagonismo feminino, Representatividade e Colaboração.
- **Slide 3**: "Organizado e protagonizado por mulheres" suavizado
  para "Organizado por mulheres" — a programação inclui palestrante
  homem (workshop IBM Bob, Matheus Oliveira). O lede mantém
  "protagonismo feminino" como valor da edição, e a fala agora diz
  "aberta a todas as pessoas, inclusive no palco".
- **Numeração e transição**: removidos os rodapés `.slide-foot` com
  "NN / 16" de todos os slides (o contador `1 / 16` dos controles de
  navegação foi mantido). Slides passaram de `display: none/block`
  para pilha em `grid-area: 1/1` com transição de opacidade +
  deslocamento vertical (0.45s, fade suave); `@media print` força
  `opacity/visibility/transform` para o PDF seguir com 16 páginas, e
  o script de exportação roda com `reducedMotion: "reduce"` para
  screenshots nítidos.
- **Slide 2 (edições)**: faixa "Edições DevConverge LATAM" abaixo dos
  pilares com as edições listadas no site oficial — Sprint SP (Nubank
  Spark, São Paulo), Sprint Buenos Aires (03/12 · Interbanking ·
  híbrida) e HER São Paulo (12/12 · Anhembi Morumbi), esta com borda
  vermelha e tag "EDIÇÃO ATUAL". Fala do roteiro menciona as edições
  anteriores.
- **Slide 4**: adicionada a comunidade de cada organizadora sob o nome
  (`.member-community`, vermelho em caixa alta), conforme o site oficial:
  Monica Hillman → HostGator, Jackeline Nascimento → Leitura Dev, Joana
  Raquel → Mulheres na Tech, Cilene Danta → Café em Código, Yuki Tanaka
  → WoHackers. Roteiro atualizado.
- **Slide 4 (profissão)**: adicionada linha de profissão/cargo entre
  nome e comunidade (`.member-role`, cinza): Monica → Coordenadora de
  Marketing de Comunidades (confirmado via MVPConf/Luma/LinkedIn),
  Jackeline → Engenheira de software (a pedido dela, sem "backend"), Joana → Qualidade de
  software, Cilene → Engenharia de software, Yuki → Gestora de produtos.
- **Rodapé**: removida a miniatura do pôster (`.slide-mark`) de todos os
  14 slides de conteúdo; resta apenas a paginação `NN / 16` alinhada à
  direita. O PNG promocional não é mais usado em nenhum slide.
- **Comunicação sem gênero**: substituídas marcações binárias por
  substantivos coletivos neutros (padrão de manuais de linguagem não
  sexista, sem neolinguagem): "Sejam muito bem-vindas e bem-vindos" →
  "Boas-vindas a todas as pessoas" (capa e fala); "palestrantes,
  mentoras e facilitadoras" → "todas as pessoas que dedicaram tempo...
  em palestras, mentorias e facilitação" (slide 5 e fala); "Obrigada
  por acreditarem" → "Gratidão por acreditarem nesta iniciativa!"
  (slide 7); kicker "Patrocinadores e apoiadores" → "Patrocínio e
  apoio"; "Um excelente evento para todos nós!" → "para todas as
  pessoas!" (slide 16 e fala). Mantidas as referências factuais e de
  marca: "organizadoras", "protagonizado por mulheres", "Feito por
  elas." e "aberto a todas as pessoas".
- **Slide 2**: pilares alinhados ao site oficial do DevConverge LATAM
  (devconvergelatam.com) — "Tecnologia, Conhecimento, Comunidade"
  substituídos pelos 4 oficiais: Inovação ("Tecnologias de ponta"),
  Networking ("Conexões valiosas"), Aprendizado ("Conteúdo prático") e
  Comunidade ("Feito pela comunidade"). Grid passou de 3 para 4 cards
  (largura 19.875cqw, mesma faixa horizontal); roteiro atualizado.
- Conferência cruzada com devconvergeher.netlify.app: organizadoras,
  comunidades (9), apoiadores (14) e QR de programação conferem.
- PDF e screenshots regerados em `output/`.

### Rodada — estrutura e retoques finais

- **Novos divisores de seção** (escuros, mesma linguagem da capa):
  slide 8 "Benefícios para participantes." e slide 12 "A programação
  do dia." (classes `.divider-*`). Deck passou a 18 slides.
- **Slide 7**: Tech Leads Club incluído (patrocinou as camisetas —
  citado na fala); grid em ordem alfabética com 14 logos; fundos
  brancos removidos dos PNGs (`scripts/remove-white-bg.py`,
  originais em `assets/logos/_orig/`); HostGator, IBM e Dasa com
  `.sponsor--big`; Casa do Código ganhou rótulo; agradecimento à
  Anhembi virou card com filete vermelho.
- **Slide 4**: organizadoras em ordem alfabética.
- **Slides 9–11**: coluna esquerda centralizada (grupo "13% DE
  DESCONTO" no hero, cupom em largura total, termos e URL
  centrados); slide 11 alinhado ao mesmo ritmo (faixa de logos mais
  alta, stat/texto centrados, URL no rodapé da coluna).
- **Slide 13**: cards de experiências com descrição e mais altos.
- **Slide 14**: faixa "como funciona" em 3 passos numerados.
- **Slide 15**: texto cita oficina de eletrônica; segunda faixa de
  info (vagas limitadas); card Connect Byte mais alto.
- **Slide 17**: legenda "Aponte a câmera para acessar" nos QRs.

## Rodada — Encerramento e feedback

- Slide 19 (novo): encerramento escuro espelhando a abertura oficial —
  "Este dia foi construído por todas as pessoas." + HER.
- Slide 20 (novo): formulário de feedback com QR Code
  (forms.gle/ouQPs7vwRei2rrn68) — "Responda e concorra aos brindes!"
- QR gerado localmente (scripts usam python-qrcode). Deck: 20 slides.
