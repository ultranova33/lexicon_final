import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const make = () => {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set');
  // Supabase transaction pooler: prepared statements are not supported
  return drizzle(postgres(url, { prepare: false, max: 3, idle_timeout: 20 }), { schema });
};

const store = globalThis as unknown as { lexiconDb?: ReturnType<typeof make> };
export const db = () => (store.lexiconDb ??= make());
