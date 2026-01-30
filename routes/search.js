const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "Query pencarian (q) wajib diisi",
      });
    }

    const response = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      {
        params: {
          api_key: process.env.TMDB_API_KEY,
          query: q,
          language: "en-US",
        },
      }
    );

    res.status(200).json({
      success: true,
      data: response.data.results, // ✅ ARRAY
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal melakukan pencarian film",
    });
  }
});

module.exports = router;
