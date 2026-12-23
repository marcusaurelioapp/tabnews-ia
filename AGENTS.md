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
npm run lint    # roda o ESLint (js/recommended + eslint-config-next/core-web-vitals + Vitest nos testes)
npm run format  # formata os arquivos com o Prettier
npm run format:check  # só verifica a formatação, sem alterar arquivos
npm run services:up   # sobe o Postgres local no Docker e espera ele ficar pronto
npm run services:down # derruba o Postgres local (os dados ficam no volume)
npm test              # faz o build e roda os testes (precisa do Postgres no ar)
```

## Banco de dados

- Postgres 19.0 rodando no Docker, definido em `compose.yaml`.
- As credenciais locais ficam no `.env.development` e o acesso ao banco passa pelo `infra/database.js`.

## Convenções

- O conteúdo do site e as mensagens de commit são escritos em português (pt-BR).
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check`; ambos precisam passar.
- **Toda rota precisa de um teste E2E** em `tests/` (por exemplo, `app/api/v1/status/route.js` → `tests/api/v1/status.test.js`). O teste acessa o servidor de verdade via `fetch` (o `tests/servidor.js` sobe o `next start`) e o banco de verdade, sem mocks. Crie ou atualize o teste junto com a rota e rode `npm test` antes de concluir. O ESLint bloqueia mocks em `tests/` (`vi.mock`, `vi.fn`, `vi.spyOn` etc.) e o Vitest reprova testes que não executam nenhum `expect` (`expect.requireAssertions`).
- A formatação é responsabilidade do Prettier (configuração padrão, em `.prettierrc`). Não ajuste estilo à mão nem adicione regras de formatação no ESLint: o `eslint-config-prettier` já desliga as que conflitam.
- Há um hook de pre-commit (Husky + lint-staged, configurado no `package.json`) que roda `eslint --fix` e `prettier --write` nos arquivos staged. Ele corrige o que for automático e bloqueia o commit se sobrar erro; corrija o problema em vez de pular o hook com `--no-verify`.
- Desde o Next.js 16 o comando `next lint` não existe mais; use `npm run lint`, que chama o ESLint direto (configuração em `eslint.config.mjs`).

## Fluxo de trabalho (GitHub Flow)

Siga o [GitHub Flow](https://docs.github.com/pt/get-started/using-github/github-flow). Nunca faça commit direto na `main`; toda alteração entra por pull request.

1. Parta sempre da `main` atualizada: `git switch main && git pull --ff-only`.
2. Crie uma branch curta e descritiva, com o tipo como prefixo: `git switch -c feat/rota-status` (ou `fix/`, `docs/`, `ci/`).
3. Faça os commits, envie a branch com `git push -u origin <branch>` e abra o PR para a `main`.
4. Só faça o merge com todos os checks do CI passando.
5. Depois do merge, volte para a `main`, atualize-a e apague a branch local e a remota: `git push origin --delete <branch>` e `git branch -d <branch>`.
