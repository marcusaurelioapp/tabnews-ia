import { spawn } from "node:child_process";

const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;

async function esperarServidor(timeoutMs = 30_000) {
  const limite = Date.now() + timeoutMs;
  while (Date.now() < limite) {
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Servidor não respondeu em ${URL_BASE} a tempo`);
}

export default async function setup({ provide }) {
  // O `next start` roda em modo produção e não lê o .env.development,
  // então carregamos as credenciais do banco local aqui e o servidor as herda.
  process.loadEnvFile(".env.development");

  const servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });

  const desligar = () => {
    try {
      // Mata o grupo de processos inteiro (npx + next).
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // O servidor já foi encerrado.
    }
  };

  try {
    await esperarServidor();
  } catch (erro) {
    desligar();
    throw erro;
  }

  provide("urlBase", URL_BASE);

  return desligar;
}
