import { Pool } from "pg";
import { validateEnvVars } from "./api-utils";

/**
 * Database connection pool singleton
 * Ensures only one pool instance is created across the application
 */

// Validate required environment variables
const requiredEnvVars = [
  'PGSQL_USER',
  'PGSQL_PASSWORD',
  'PGSQL_HOST',
  'PGSQL_PORT',
  'PGSQL_DATABASE'
];

validateEnvVars(requiredEnvVars);

// Global variable to store the pool instance
let pool = null;

/**
 * Gets or creates the database connection pool
 * @returns {Pool} PostgreSQL connection pool
 */
function getPool() {
  if (!pool) {
    pool = new Pool({
      user: process.env.PGSQL_USER,
      password: process.env.PGSQL_PASSWORD,
      host: process.env.PGSQL_HOST,
      port: process.env.PGSQL_PORT,
      database: process.env.PGSQL_DATABASE,
      // Add connection pool settings for better performance
      max: 20, // Maximum number of clients in the pool
      idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
      connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection cannot be established
    });

    // Handle pool errors
    pool.on('error', (err) => {
      console.error('Unexpected error on idle database client', err);
    });
  }

  return pool;
}

const conn = getPool();

export default conn;