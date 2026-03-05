const fs = require("fs");
const path = require("path");
const { pool } = require("../config/database");

async function migrate() {
  const migrationsDir = __dirname;
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  console.log("🚀 Starting migrations...");

  for (const file of files) {
    const filePath = path.join(migrationsDir, file);
    const sql = fs.readFileSync(filePath, "utf8");

    try {
      await pool.query(sql);
      console.log(`✅ Applied migration: ${file}`);
    } catch (err) {
      console.error(`❌ Error applying migration ${file}:`, err);
      process.exit(1);
    }
  }

  console.log("🎉 All migrations applied successfully");
  process.exit(0);
}

migrate();
