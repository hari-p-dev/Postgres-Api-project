require("dotenv").config();
const app = require("./app");
const { pool } = require("./config/database");

const PORT = process.env.PORT || 5000;

// Test database connection
pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
    // In containerized environments, we might want to retry rather than exit
    // process.exit(1);
  } else {
    console.log("✅ Database connected at:", res.rows[0].now);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV}`);
  console.log(`🌐 API URL: http://localhost:${PORT}/api`);
});
