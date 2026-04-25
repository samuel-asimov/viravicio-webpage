# Viravício — Website

Landing page institucional da **Viravício Chocolates Artesanais**. Site estático puro: HTML + CSS + JS vanilla, sem build step.

> Brigadeiros, beijinhos e brigadeirões artesanais. Chocolate que vicia.

## Stack

- HTML5 estático
- CSS com custom properties (design tokens)
- JavaScript vanilla com `defer`
- Google Fonts (Abril Fatface + DM Sans)
- Sem framework, sem bundler, sem npm

## Como rodar localmente

```bash
python3 -m http.server 8000
```

Depois abra <http://localhost:8000>.

> Abrir o `index.html` direto via `file://` quase funciona, mas o ícone do WhatsApp via `<use href="#wa-icon">` e algumas otimizações exigem servidor — sempre use o `http.server`.

## Estrutura

```
.
├── index.html                  # Página única (landing)
├── README.md                   # Este arquivo
├── .gitignore
│
├── assets/                     # Tudo que vai pro deploy
│   ├── css/
│   │   ├── tokens.css          # Design tokens (cores, type, radius, shadow)
│   │   └── styles.css          # Estilos da landing
│   ├── js/
│   │   └── main.js             # Interação do FAQ
│   ├── icons/
│   │   ├── favicon.svg         # Favicon
│   │   └── whatsapp.svg        # SVG standalone do WA (a página usa sprite inline)
│   └── images/
│       ├── hero/hero.jpg       # Foto do hero
│       ├── products/*.png      # Cards de produto (slugs oficiais)
│       └── features/           # Fotos de seções de marketing
│
└── brand/                      # NÃO vai pro deploy — material da marca
    ├── BRAND.md                # Diretrizes de marca, paleta, tom de voz
    └── photo-archive/          # Fotos brutas para futuras edições
```

## Convenções

### Imagens de produto

- Vão em `assets/images/products/` com slug **alinhado ao nome oficial** do produto (ver [`brand/BRAND.md`](brand/BRAND.md#linha-de-produtos)).
- Ex.: `brigadeiro-ao-leite.png`, `brigadeirao-morango-recheado.png` — **sem prefixo `card-`** (a pasta já dá o domínio).
- Formato preferido: PNG quadrado 1024×1024 para cards, JPG para fotos amplas (hero/feature).
- Otimize antes de subir. O hero foi convertido de PNG 2.4 MB para JPG 198 KB com `Pillow` (qualidade 85, progressive).

### Tokens de design

- **Toda** cor / tipografia / radius / sombra deve sair de [`assets/css/tokens.css`](assets/css/tokens.css).
- Nunca hardcode hex no CSS de página — adicione um token novo se faltar.

### JavaScript

- Tudo em [`assets/js/main.js`](assets/js/main.js), carregado com `defer`.
- Sem inline `onclick=`. Usar `addEventListener`.

## Adicionando um novo produto

1. Salvar a foto 1024×1024 em `assets/images/products/<slug>.png` (slug = nome oficial em kebab-case).
2. No `index.html`, dentro de `.produtos-grid` (ou `.produtos-grid-brigadeirao`), copiar um `.produto-card` existente e ajustar:
   - `<img src="assets/images/products/<slug>.png" alt="...">`
   - `.produto-overline`, `.produto-title`, `.produto-desc`
   - URL do WhatsApp com o nome do produto na query string (`text=...`)
3. Atualizar a tabela em [`brand/BRAND.md`](brand/BRAND.md#linha-de-produtos).

## Deploy

Qualquer host de site estático funciona (Netlify, Vercel, GitHub Pages, Cloudflare Pages, S3+CloudFront).

Antes de publicar, **não envie a pasta `brand/`** — ela contém material interno. Configure o seu host para publicar a partir da raiz, mas com a regra de ignorar `brand/` (ou faça deploy a partir de uma branch que não tenha `brand/`).

Em GitHub Pages (raiz da branch `main`), a opção mais simples é manter um arquivo `.nojekyll` na raiz e adicionar `brand/` ao `.gitignore` do branch de deploy.

## Marca

Diretrizes completas (paleta, tom de voz, linha de produtos, tipografia) em [`brand/BRAND.md`](brand/BRAND.md).
