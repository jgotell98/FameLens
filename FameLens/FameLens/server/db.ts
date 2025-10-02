import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "../shared/schema";

// Database connection configuration
const sqlite = new Database("db.sqlite");

// Create a drizzle instance
export const db = drizzle(sqlite, { schema });

// Export the sqlite instance for direct access if needed
export { sqlite };