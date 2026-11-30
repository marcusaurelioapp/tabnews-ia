# AGENTS.md

Guia para agentes de IA trabalharem neste repositório.

## Sobre o projeto

**tabnews-ia** é o projeto do curso [curso.dev/ia](https://curso.dev/ia). A ideia é construir um site no estilo do TabNews com a ajuda de IA.

## Stack

- Next.js com **App Router** (diretório `app/`)
- React
- JavaScript puro (sem TypeScript)

As versões exatas estão no `package.json`.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # sobe o build de produção
npm run lint    # roda o ESLint (eslint-config-next + core-web-vitals)
npm run format  # formata os arquivos com o Prettier
npm run format:check  # só verifica a formatação, sem alterar arquivos
```

## Convenções

- O conteúdo do site e as mensagens de commit são escritos em português (pt-BR).
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check`; ambos precisam passar.
- A formatação é responsabilidade do Prettier (configuração padrão, em `.prettierrc`). Não ajuste estilo à mão nem adicione regras de formatação no ESLint: o `eslint-config-prettier` já desliga as que conflitam.
- Há um hook de pre-commit (Husky + lint-staged, configurado no `package.json`) que roda `eslint --fix` e `prettier --write` nos arquivos staged. Ele corrige o que for automático e bloqueia o commit se sobrar erro; corrija o problema em vez de pular o hook com `--no-verify`.
- Desde o Next.js 16 o comando `next lint` não existe mais; use `npm run lint`, que chama o ESLint direto (configuração em `eslint.config.mjs`).
