# Suor e Juros

Portal estático em português do Brasil sobre finanças pessoais, juros, cartão de crédito, salário mínimo, aposentadoria e direitos do INSS. Acompanha o canal [@suorejuros](https://www.youtube.com/@suorejuros).

Endereço publicado: [https://carlosg20365.github.io/suor-e-juros/](https://carlosg20365.github.io/suor-e-juros/)

## Stack

Next.js (App Router) com `output: "export"`, `basePath: "/suor-e-juros"` e `trailingSlash: true`. A busca e o filtro de editorias ficam no cliente, em `HomeExplorer`, para o `next build` gerar HTML estático sem `searchParams` no servidor.

## Scripts

```bash
npm ci
npm run build
```

O build escreve o site em `out/`. O GitHub Pages publica essa pasta pelo workflow `.github/workflows/deploy-pages.yml` a cada push na `main`. Nas configurações do repositório, a origem do Pages precisa ser **GitHub Actions**.

## O que não é

Os textos são educativos. Não substituem o decreto do salário mínimo, a portaria do INSS, a resolução do Banco Central nem o contrato do banco. A fonte oficial está no fim de cada guia.
