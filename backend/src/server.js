import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 5000;
//start the server
async function startServer() {
  try {
    // Test the database connection
    await pool.query("SELECT 1");
    console.log("Connected to PostgreSQL");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

startServer();