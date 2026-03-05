const fs = require("fs");
const path = require("path");
const { pool } = require("../config/database");

async function seed() {
  const seedFile = path.join(__dirname, "initial_data.sql");
  const sql = fs.readFileSync(seedFile, "utf8");

  console.log("🌱 Seeding database...");

  try {
    await pool.query(sql);
    console.log("✅ Database seeded successfully");
  } catch (err) {
    console.error("❌ Error seeding database:", err);
    process.exit(1);
  }

  process.exit(0);
}

seed();
