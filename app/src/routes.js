const express = require('express');
const { pool, redis } = require('./db');
const { nanoid } = require('nanoid');

const router = express.Router();

// POST /shorten — নতুন short URL বানাও
router.post('/shorten', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const shortCode = nanoid(6);
    await pool.query(
      'INSERT INTO urls (short_code, original_url) VALUES ($1, $2)',
      [shortCode, url]
    );

    const shortUrl = `${process.env.BASE_URL}/${shortCode}`;
    res.json({ shortUrl, shortCode });

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /:code — redirect করো
router.get('/:code', async (req, res) => {
  const { code } = req.params;

  try {
    // Redis cache check করো আগে
    const cached = await redis.get(`url:${code}`);
    if (cached) {
      await pool.query(
        'UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1',
        [code]
      );
      return res.redirect(cached);
    }

    // Cache miss — DB থেকে আনো
    const result = await pool.query(
      'SELECT original_url FROM urls WHERE short_code = $1',
      [code]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'URL not found' });
    }

    const originalUrl = result.rows[0].original_url;

    // Redis এ cache করো (24 ঘণ্টা)
    await redis.setEx(`url:${code}`, 86400, originalUrl);

    await pool.query(
      'UPDATE urls SET clicks = clicks + 1 WHERE short_code = $1',
      [code]
    );

    res.redirect(originalUrl);

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /stats/:code — analytics দেখো
router.get('/stats/:code', async (req, res) => {
  const { code } = req.params;

  try {
    const result = await pool.query(
      'SELECT * FROM urls WHERE short_code = $1',
      [code]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
