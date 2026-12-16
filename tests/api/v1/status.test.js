import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const dataAtualizacao = new Date(corpo.updated_at);
    expect(corpo.updated_at).toBe(dataAtualizacao.toISOString());
    expect(Math.abs(Date.now() - dataAtualizacao.getTime())).toBeLessThan(
      60_000,
    );

    const { database } = corpo.dependencies;
    expect(database.version).toMatch(/^19\.0\b/);
    expect(database.max_connections).toBe(100);
    expect(database.opened_connections).toBeGreaterThanOrEqual(1);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );
  });
});

describe("Teste sem expect", () => {
  test("só acessa a rota e não verifica nada", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });
});
