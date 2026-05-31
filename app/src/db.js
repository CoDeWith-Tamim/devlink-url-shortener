const { Pool } = require('pg');
const { createClient } = require('redis');

// PostgreSQL connection
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
});

// Redis connection
const redis = createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
  }
});

redis.on('error', (err) => console.log('Redis error:', err));

const connectRedis = async () => {
  await redis.connect();
  console.log('Redis connected');
};

// Create URLs table if not exists
const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS urls (
      id SERIAL PRIMARY KEY,
      short_code VARCHAR(10) UNIQUE NOT NULL,
      original_url TEXT NOT NULL,
      clicks INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
  console.log('Database ready');
};

module.exports = { pool, redis, connectRedis, initDB };
