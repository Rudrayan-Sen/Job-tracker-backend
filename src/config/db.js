// This file sets up ONE connection pool that the whole app reuses.
// A "pool" manages multiple DB connections so requests don't fight
// each other or open a fresh connection every single time (slow + wasteful).

const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Most free-tier hosted Postgres (like Neon/Supabase) require SSL.
  ssl: { rejectUnauthorized: false },
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle Postgres client", err);
});

module.exports = pool;
