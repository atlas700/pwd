import "server-only";

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { env } from "@/env";
import * as schema from "@/db/schema";

const globalForDb = globalThis as unknown as {
  sql: ReturnType<typeof postgres> | undefined;
};

const sql =
  globalForDb.sql ??
  postgres(env.DATABASE_URL, {
    prepare: false,
  });

if (env.NODE_ENV !== "production") {
  globalForDb.sql = sql;
}

export const db = drizzle({
  client: sql,
  schema,
});
