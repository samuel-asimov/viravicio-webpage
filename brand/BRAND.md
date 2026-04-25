# Viravício — Brand Guidelines

## Sobre a Marca

**Viravício** é uma marca de chocolates artesanais idealizada por **Eduardo Junior**, nascida do compromisso de transformar o simples ato de comer um docinho em uma experiência memorável — daquelas que viram vício.

> "Cada doce é produzido para entregar sabor intenso, textura perfeita e aquela sensação de 'só mais um'."

**Categoria:** Chocolates artesanais premium — docinhos (15g) e brigadeirões (55g)

---

## Linha de Produtos

### Docinhos Tradicionais (15g)

| Produto                  | Slug do arquivo                  |
| ------------------------ | -------------------------------- |
| Brigadeiro ao Leite      | `brigadeiro-ao-leite`            |
| Brigadeiro Meio Amargo   | `brigadeiro-meio-amargo`         |
| Brigadeiro de Morango    | `brigadeiro-morango`             |
| Beijinho                 | `beijinho`                       |
| Chocobol                 | `chocobol`                       |
| Napolitano               | `napolitano` *(foto pendente)*   |
| Esticadinho              | `esticadinho` *(foto pendente)*  |
| Leite Ninho              | `leite-ninho`                    |
| Shot (brigadeiro com amendoim) | `shot-amendoim`            |

### Brigadeirões (55g)

| Produto                                       | Slug do arquivo                         |
| --------------------------------------------- | --------------------------------------- |
| Brigadeirão de Morango Recheado               | `brigadeirao-morango-recheado`          |
| Brigadeirão de Leite Ninho Recheado c/ Morango | `brigadeirao-ninho-recheado-morango`   |

### Formatos de Venda

- Caixa 4 unidades
- Caixa 25 unidades
- Meio cento (50 unidades)
- Cento (100 unidades)
- Brigadeirão avulso

---

## Conteúdo & Tom de Voz

- **Tom de voz:** sedutor, sensorial, afetivo. Convida ao prazer sem culpa. Cria desejo.
- **Pessoa:** 1ª pessoa do plural (nós) institucionalmente; 2ª pessoa do singular (você) em comunicações diretas.
- **Caixa:** Sentence case para copy emocional; Title Case para nomes de produtos.
- **Emoji:** Não usado na comunicação principal. Reservado para redes sociais informais.
- **Vibe:** Premium artesanal — elegante mas acessível. Intenso, memorável, afetivo.

**Exemplos de copy:**

- "Chocolate que vicia"
- "Só mais um"
- "Uma experiência memorável — daquelas que viram vício"
- "Sabor marcante, cremosidade impecável e acabamento elegante"
- "Não é só sobremesa — é memória afetiva, é presente, é celebração"

---

## Visual Foundations

A fonte canônica dos tokens é [`assets/css/tokens.css`](../assets/css/tokens.css). Esta seção descreve **o que está implementado**, não uma proposta separada.

### Paleta — Rosa · Branco · Chocolate

#### Rosa (Primary)

| Token         | Hex       | Uso                                    |
| ------------- | --------- | -------------------------------------- |
| `--pink-50`   | `#FFF0F6` | Fundo de cards delicados, hero blob    |
| `--pink-100`  | `#FFD6EA` | Hero circle, badges suaves             |
| `--pink-200`  | `#FFB3D4` | Borda de tags, divisores delicados     |
| `--pink-300`  | `#FF80B5` | Hover de elementos secundários         |
| `--pink-400`  | `#FF4D96` | Acentos em fundo escuro                |
| **`--pink-500`** ★ | `#FF2178` | **Primary** — CTAs, links, acento    |
| `--pink-600`  | `#E0005A` | Hover do primary                       |
| `--pink-700`  | `#B30048` | Estados pressed                        |
| `--pink-800`  | `#800033` | Reservado                              |

#### Chocolate (Dark)

| Token         | Hex       | Uso                                    |
| ------------- | --------- | -------------------------------------- |
| `--choc-50`   | `#FDF5F0` | -                                      |
| `--choc-100`  | `#F5DFD0` | Borders padrão                         |
| `--choc-200`  | `#E0B898` | Backgrounds de produto (caramelo)      |
| `--choc-300`  | `#C48A60` | -                                      |
| `--choc-400`  | `#9A5A30` | `--fg-muted`                           |
| `--choc-500`  | `#6B3318` | -                                      |
| `--choc-600`  | `#4A1F0C` | `--fg-secondary`, hover de btn-dark    |
| `--choc-700`  | `#321308` | Backgrounds escuros de cards           |
| **`--choc-800`** ★ | `#200A04` | **Primary Dark** — `--bg-dark`, texto |
| `--choc-900`  | `#100402` | Footer                                 |

#### Branco Quente

| Token            | Hex       | Uso                              |
| ---------------- | --------- | -------------------------------- |
| `--white-pure`   | `#FFFFFF` | Surfaces de card                 |
| **`--white-warm`** ★ | `#FFFBF8` | **Fundo principal** da página |
| `--white-cream`  | `#FF5EE`  | Seções com toque acolhedor       |
| `--white-pink`   | `#FFF0F6` | Variação rosada                  |

### Tokens Semânticos

| Token              | Aponta para         | Significado                       |
| ------------------ | ------------------- | --------------------------------- |
| `--bg-page`        | `--white-warm`      | Fundo do `<body>`                 |
| `--bg-surface`     | `--white-pure`      | Fundo de cards                    |
| `--bg-pink`        | `--pink-500`        | Seções com fundo rosa             |
| `--bg-dark`        | `--choc-800`        | Seções escuras (depoimentos, CTA) |
| `--fg-primary`     | `--choc-800`        | Texto principal                   |
| `--fg-secondary`   | `--choc-600`        | Texto de parágrafo                |
| `--fg-muted`       | `--choc-400`        | Captions, microcopy               |
| `--accent`         | `--pink-500`        | CTAs, links                       |
| `--accent-hover`   | `--pink-600`        | Hover dos CTAs                    |
| `--border`         | `--choc-100`        | Bordas neutras                    |
| `--border-pink`    | `--pink-200`        | Bordas em contexto rosa           |

### Tipografia

| Token            | Família                          | Uso                                  |
| ---------------- | -------------------------------- | ------------------------------------ |
| `--font-display` | `'Abril Fatface', Georgia, serif`| Headlines, títulos, números grandes  |
| `--font-body`    | `'DM Sans', Helvetica, sans-serif`| Texto corrido, botões, UI           |

Carregadas via Google Fonts no topo de `tokens.css`.

### Radius

`--r-sm: 12px` · `--r-md: 20px` · `--r-lg: 28px` · `--r-xl: 40px` · `--r-full: 9999px` (pílula).

### Shadows

| Token            | Valor                                |
| ---------------- | ------------------------------------ |
| `--shadow-sm`    | `0 2px 8px rgba(32,10,4,.07)`        |
| `--shadow-md`    | `0 4px 24px rgba(32,10,4,.10)`       |
| `--shadow-lg`    | `0 8px 40px rgba(32,10,4,.13)`       |
| `--shadow-pink`  | `0 8px 32px rgba(255,33,120,.28)`    |

### Layout

- Grid limpo, espaçamento generoso (`.section { padding: 96px 0 }`).
- Tipografia grande e ousada em hero (`clamp(52px,6.5vw,88px)`).
- Fotos de produto em destaque dentro de `.produto-card` arredondado (`var(--r-xl)`).
- Sem gradientes agressivos. Texturas sutis via `.texture-dots` / `.texture-dots-pink`.

### Animações

- Fade/elevação suave: `transition: all .2s ease`.
- Hover em card: `translateY(-6px)` + `box-shadow: var(--shadow-lg)`.
- Hover em CTA primary: `translateY(-2px)` + sombra rosa expandida.

### Iconografia

- Ícones inline minimalistas. WhatsApp como SVG sprite em [`assets/icons/whatsapp.svg`](../assets/icons/whatsapp.svg) e injetado no topo de `<body>` no `index.html`.
- Sem emoji no produto principal — apenas em redes sociais informais.
