# Manual dos Padrinhos · Família Lomas Araújo

Um manual digital, elegante e acolhedor para os padrinhos e madrinhas do
casamento de **18 de dezembro de 2026** — pensado para ser lido com
conforto no celular.

Site estático, sem dependências e sem etapa de build: é só abrir o
`index.html`.

## Estrutura

```
index.html            página única com todas as seções
assets/css/styles.css  design e responsividade
assets/js/main.js      interações (menu, revelações ao rolar)
favicon.svg            monograma KV
```

## Ver localmente

Abra o `index.html` no navegador — ou, para um servidor local:

```bash
python -m http.server 8000
# depois acesse http://localhost:8000
```

## Publicar (GitHub Pages)

O repositório já inclui um fluxo em `.github/workflows/deploy.yml` que
publica automaticamente a cada `push` na branch `main`.

Para ativar, uma única vez:
**Settings → Pages → Build and deployment → Source: GitHub Actions.**

## Conteúdo

O texto do manual vive direto no `index.html`, em seções bem marcadas
(`#boas-vindas`, `#madrinhas`, `#padrinhos`, `#horario`, `#duvidas`,
`#agradecimento`). Para ajustar qualquer trecho, basta editar o HTML.

---

Feito com carinho. 🤍
