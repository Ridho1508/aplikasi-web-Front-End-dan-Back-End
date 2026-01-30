const express = require("express");
const axios = require("axios");
const router = express.Router();

const API_KEY = process.env.TMDB_API_KEY;

router.get("/popular", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular",
      {
        params: {
          api_key: API_KEY,
          language: "en-US",
          page: 1,
        },
      }
    );

    res.status(200).json({
      success: true,
      data: response.data.results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal mengambil popular movies",
    });
  }
});

module.exports = router;
