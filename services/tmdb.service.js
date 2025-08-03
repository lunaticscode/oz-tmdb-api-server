const { HttpStatusCode } = require("axios");
const { API_ENDPOINTS } = require("../consts/api.const");
const { tmdbApi } = require("../utils/api");

const getPopularMovies = async () => {
  try {
    const request = await tmdbApi.get(API_ENDPOINTS.TMDB.POPULAR_MOVIES);
    if (request.status === HttpStatusCode.Ok) {
      const response = request.data;
      return response.results;
    } else {
      throw new Error("getPopularMovies error");
    }
  } catch (err) {
    throw err;
  }
};

const getMovies = (page) => {
  try {
  } catch (err) {}
};

const getMovieDetail = (movieId) => {
  try {
  } catch (err) {}
};

module.exports = {
  getPopularMovies,
  getMovies,
  getMovieDetail,
};
