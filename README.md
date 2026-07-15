# Manual dos Padrinhos · Família Lomas Araújo

Um manual digital, elegante e acolhedor para os padrinhos e madrinhas do
casamento de **18 de dezembro de 2026** — pensado para ser lido com
conforto tanto no computador quanto no celular.

## Stack

- **Vite** + **React** + **TypeScript**
- **Tailwind CSS v4** (design system em `src/index.css`)
- **Framer Motion** (animações suaves de entrada e ao rolar)

## Desenvolvimento

```bash
npm install
npm run dev      # servidor local com hot reload
```

## Build de produção

```bash
npm run build    # gera a pasta dist/
npm run preview  # pré-visualiza o build
```

## Estrutura

```
src/
  data/content.ts        textos, nomes e dados do manual (edite aqui)
  components/
    Botanical.tsx        ilustrações botânicas em SVG (raminhos, louros, arco)
    Monogram.tsx         monograma KV
    Nav.tsx              navegação + índice mobile + barra de progresso
    Hero.tsx             capa
    Primitives.tsx       Section / Eyebrow / Title reutilizáveis
    Reveal.tsx           animações de entrada (Framer Motion)
    sections/            Welcome, DressCode, Schedule, Faq, Thanks, Footer
  index.css              design system (cores, tipografia, base)
```

**Para ajustar textos ou nomes**, edite `src/data/content.ts` — é onde
vivem o casal, a data, o local e o conteúdo de cada seção.

## Publicação (GitHub Pages)

O repositório inclui `.github/workflows/deploy.yml`, que a cada `push` na
branch `main` faz o build e publica automaticamente.

Ative uma única vez em **Settings → Pages → Build and deployment →
Source: GitHub Actions**. O site ficará em
`https://psikarolynelomas.github.io/manualdospadrinhos/`.

> O caminho base (`/manualdospadrinhos/`) está configurado em
> `vite.config.ts`. Se o repositório for renomeado ou usar domínio
> próprio, ajuste o `base` lá.

---

Feito com carinho. 🤍
