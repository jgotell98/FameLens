import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { db, sqlite } from "../server/db";

// Run migrations
async function runMigrations() {
  try {
    await migrate(db, { migrationsFolder: "./migrations" });
    console.log("Migrations completed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  } finally {
    sqlite.close();
  }
}

runMigrations();