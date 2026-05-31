require('dotenv').config();
const express = require('express');
const { connectRedis, initDB } = require('./db');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/', routes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'DevLink API' });
});

// Start server
const start = async () => {
  try {
    await connectRedis();
    await initDB();
    app.listen(PORT, () => {
      console.log(`DevLink API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Startup error:', err);
    process.exit(1);
  }
};

start();
