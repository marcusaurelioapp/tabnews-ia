import { query } from "../../../../infra/database.js";

export async function GET() {
  const resultado = await query(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  const { version, max_connections, opened_connections } = resultado.rows[0];

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: { version: "16.0", max_connections, opened_connections },
    },
  });
}
