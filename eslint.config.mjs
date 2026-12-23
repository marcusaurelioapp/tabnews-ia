import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const MENSAGEM_SEM_MOCKS =
  "Mocks são proibidos: o teste deve acessar o servidor e o banco de verdade (veja o AGENTS.md).";

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**/*.test.js"],
    ...vitest.configs.recommended,
  },
  {
    // Inclui os arquivos de apoio, para um mock não escapar por um helper.
    files: ["tests/**/*.{js,jsx,mjs,cjs}"],
    plugins: { vitest },
    rules: {
      "vitest/no-restricted-vi-methods": [
        "error",
        {
          mock: MENSAGEM_SEM_MOCKS,
          doMock: MENSAGEM_SEM_MOCKS,
          importMock: MENSAGEM_SEM_MOCKS,
          mockObject: MENSAGEM_SEM_MOCKS,
          fn: MENSAGEM_SEM_MOCKS,
          spyOn: MENSAGEM_SEM_MOCKS,
          stubGlobal: MENSAGEM_SEM_MOCKS,
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
