const express = require('express');
const router = express.Router();
const axios = require('axios');
require('dotenv').config();

router.get('/popular', async (req, res) => {
  try {
    const response = await axios.get(`${process.env.TMDB_API_URL}/movie/popular`, {
  params: {
    api_key: process.env.TMDB_API_KEY
  }
});

    res.json(response.data.results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
