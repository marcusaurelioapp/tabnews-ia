import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/servidor.js"],
    expect: {
      // Reprova o teste que termina sem executar nenhum expect.
      requireAssertions: true,
    },
  },
});
