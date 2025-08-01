const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

router.get('/:movie_id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM reviews WHERE movie_id = $1', [req.params.movie_id]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', auth, async (req, res) => {
  const { movie_id, content } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO reviews (user_id, movie_id, content) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, movie_id, content]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await pool.query('DELETE FROM reviews WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
