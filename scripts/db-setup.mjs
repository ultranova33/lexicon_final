import './env.mjs';
import fs from 'node:fs';
import postgres from 'postgres';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set in .env.local');
const sql = postgres(process.env.DATABASE_URL, { prepare: false, max: 1, onnotice: () => {} });
await sql.unsafe(fs.readFileSync('db/schema.sql', 'utf8'));
const tables = await sql`select relname, relrowsecurity from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' order by relname`;
for (const t of tables) console.log(`${t.relname}  row level security: ${t.relrowsecurity ? 'on' : 'OFF'}`);
await sql.end();
