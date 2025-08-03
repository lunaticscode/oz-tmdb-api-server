const express = require("express");
const { PORT } = require("./consts/app.const");
const { getPopularMovies } = require("./services/tmdb.service");
const app = express();

// http://localhost:8080/api/movies
app.get("/api/popular-movies", async (req, res) => {
  try {
    const popularMovies = await getPopularMovies();
    return res.status(200).json({ movies: popularMovies });
  } catch (err) {
    return res.status(500).json({ message: "Interal Server Error" });
  }
});

app.listen(PORT, () => {
  console.log(`Express Running on ${PORT}`);
});
