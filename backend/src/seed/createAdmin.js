// import "dotenv/config";
// import bcrypt from "bcrypt";
// import pool from "../config/db.js";

// async function createAdmin() {
//   const username = process.env.ADMIN_USERNAME || "admin";
//   const password = process.env.ADMIN_PASSWORD || "OkbaCloud@";

//   // Hash the password (10 = salt rounds)
//   const passwordHash = await bcrypt.hash(password, 10);

//   await pool.query(
//     `INSERT INTO users (username, password_hash)
//      VALUES ($1, $2)
//      ON CONFLICT (username) DO NOTHING`,
//     [username, passwordHash]
//   );

//   console.log(`Admin user "${username}" is ready`);
//   await pool.end();
// }

// createAdmin().catch((error) => {
//   console.error("Failed to create admin:", error.message);
//   process.exit(1);
// });


import "dotenv/config";
import bcrypt from "bcrypt";
import pool from "../config/db.js";

async function createAdmin() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !password) {
    throw new Error("ADMIN_USERNAME and ADMIN_PASSWORD must be configured");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO users (username, password_hash)
     VALUES ($1, $2)
     ON CONFLICT (username)
     DO UPDATE SET password_hash = EXCLUDED.password_hash`,
    [username, passwordHash]
  );

  console.log(`Admin user "${username}" is ready`);
}

createAdmin()
  .catch((error) => {
    console.error("Failed to create admin:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });