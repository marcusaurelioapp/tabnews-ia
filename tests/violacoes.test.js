// Arquivo temporário: prova que o CI bloqueia cada violação. Não deve ir para a main.
import { expect, test, vi } from "vitest";

vi.mock("../infra/database.js");

const variavelNaoUsada = 1;

test("tem um expect que nunca é executado", () => {
  [].forEach((item) => {
    expect(item).toBe(1);
  });
});
