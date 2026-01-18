import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Create database connection
// Uses DATABASE_URL from environment
// Falls back to a dummy URL for build time (won't actually connect)
const databaseUrl = process.env.DATABASE_URL || "postgresql://dummy:dummy@localhost:5432/dummy";
const sql = neon(databaseUrl);
export const db = drizzle(sql, { schema });

// Export schema for use elsewhere
export * from "./schema";
