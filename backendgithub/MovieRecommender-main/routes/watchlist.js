const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM watchlist WHERE user_id = $1', [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  const { movie_id, title, poster_path } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO watchlist (user_id, movie_id, title, poster_path) VALUES ($1, $2, $3, $4) RETURNING *',
      [req.user.id, movie_id, title, poster_path]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM watchlist WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    res.json({ message: 'Watchlist item deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
