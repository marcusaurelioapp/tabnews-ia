import { Pool } from "pg";

function criarConfiguracao() {
  const { DATABASE_URL } = process.env;

  if (DATABASE_URL) {
    const { hostname } = new URL(DATABASE_URL);
    const bancoLocal = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);

    return {
      connectionString: DATABASE_URL,
      ssl: !bancoLocal,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

const pool = new Pool(criarConfiguracao());

export async function query(texto, valores) {
  return pool.query(texto, valores);
}
