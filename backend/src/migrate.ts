import fs from 'fs';
import path from 'path';
import { pool } from './config/db';

/**
 * Stores the migration files that have already been applied.
 * This prevents old SQL files (including data-cleanup migrations) from
 * running again every time the backend starts.
 */
const MIGRATIONS_TABLE = 'public.schema_migrations';

async function ensureMigrationsTable(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ${MIGRATIONS_TABLE} (
      filename TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

/**
 * The project database may already contain the schema but have no migration
 * history table because the previous runner re-executed every SQL file.
 * In that case, record the existing migration files as a baseline instead of
 * executing them again. A new/empty database still runs all migration files.
 */
async function baselineExistingDatabase(files: string[]): Promise<boolean> {
  const { rows: historyRows } = await pool.query<{ total: number }>(`
    SELECT COUNT(*)::int AS total
    FROM ${MIGRATIONS_TABLE}
  `);

  if (Number(historyRows[0]?.total ?? 0) > 0) {
    return false;
  }

  const { rows: schemaRows } = await pool.query<{
    has_dishes: boolean;
    has_categories: boolean;
  }>(`
    SELECT
      to_regclass('public.dishes') IS NOT NULL AS has_dishes,
      to_regclass('public.categories') IS NOT NULL AS has_categories
  `);

  const hasExistingSchema =
    Boolean(schemaRows[0]?.has_dishes) &&
    Boolean(schemaRows[0]?.has_categories);

  if (!hasExistingSchema || files.length === 0) {
    return false;
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const filename of files) {
      await client.query(
        `INSERT INTO ${MIGRATIONS_TABLE} (filename)
         VALUES ($1)
         ON CONFLICT (filename) DO NOTHING`,
        [filename],
      );
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }

  console.log(
    `[MIGRATION] Phát hiện database đã có schema. Đã ghi nhận ${files.length} migration cũ và bỏ qua việc chạy lại chúng.`,
  );
  return true;
}

export async function runMigrations(): Promise<void> {
  let dir = path.join(__dirname, '..', 'migrations');
  if (!fs.existsSync(dir)) {
    dir = path.join(process.cwd(), 'migrations');
  }

  if (!fs.existsSync(dir)) {
    console.warn('Không tìm thấy thư mục migrations:', dir);
    return;
  }

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.toLowerCase().endsWith('.sql'))
    .sort((a, b) => a.localeCompare(b));

  await ensureMigrationsTable();

  // One-time adoption for databases created before migration tracking existed.
  const baselined = await baselineExistingDatabase(files);
  if (baselined) {
    return;
  }

  for (const filename of files) {
    const { rows } = await pool.query<{ exists: boolean }>(
      `SELECT EXISTS (
         SELECT 1
         FROM ${MIGRATIONS_TABLE}
         WHERE filename = $1
       ) AS exists`,
      [filename],
    );

    if (rows[0]?.exists) {
      console.log('Skipped (đã chạy):', filename);
      continue;
    }

    const sql = fs.readFileSync(path.join(dir, filename), 'utf8');
    const client = await pool.connect();

    try {
      await client.query('BEGIN');
      await client.query(sql);
      await client.query(
        `INSERT INTO ${MIGRATIONS_TABLE} (filename)
         VALUES ($1)
         ON CONFLICT (filename) DO NOTHING`,
        [filename],
      );
      await client.query('COMMIT');
      console.log('Migrated:', filename);
    } catch (error) {
      await client.query('ROLLBACK').catch(() => undefined);
      const message =
        error instanceof Error ? error.message : String(error);
      throw new Error(`Migration thất bại (${filename}): ${message}`);
    } finally {
      client.release();
    }
  }
}

async function main(): Promise<void> {
  try {
    await runMigrations();
  } finally {
    await pool.end();
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error('Migration error:', error);
    process.exit(1);
  });
}
