const { isAxiosError } = require("axios");
const { TMDB_API_TOKEN } = require("../consts/tmdb.const");

const axios = require("axios").default;

axios.defaults.headers.common["Content-Type"] = "application/json";
axios.defaults.timeout = 5000; // 5s

// instance
const tmdbApi = axios.create({ baseURL: "https://api.themoviedb.org/3/movie" });

tmdbApi.interceptors.request.use(
  (req) => {
    if (req.data && req.data instanceof FormData) {
      req.headers["Content-Type"] = "multipart/form-data";
    }
    req.headers.Authorization = `Bearer ${TMDB_API_TOKEN}`;
    return req;
  },
  (err) => {
    if (isAxiosError(err)) {
      return Promise.reject(err);
    }
    return Promise.reject(err);
  }
);

tmdbApi.interceptors.response.use(
  (res) => {
    return res;
  },
  (err) => {
    if (isAxiosError(err)) {
      return Promise.reject(err);
    }
    return Promise.reject(err);
  }
);

module.exports = {
  tmdbApi,
};
