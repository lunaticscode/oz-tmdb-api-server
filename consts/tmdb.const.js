const dotenv = require("dotenv");
dotenv.config();

const TMDB_API_TOKEN = process.env.TMDB_API_TOKEN;

module.exports = {
  TMDB_API_TOKEN,
};
