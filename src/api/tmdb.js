import axios from "axios";

export const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

console.log("TMDB API Key:", API_KEY);

const fetchData = async (endpoint, params = {}) => {
  try {
    const res = await axios.get(`${BASE_URL}${endpoint}`, {
      params: { api_key: API_KEY, language: "en-US", ...params },
    });
    return res.data;
  } catch (error) {
    console.error("TMDB API Error:", error);
    return null;
  }
};

export const fetchPopular = (page = 1) => fetchData("/movie/popular", { page });
export const fetchTopRated = (page = 1) => fetchData("/movie/top_rated", { page });
export const fetchUpcoming = (page = 1) => fetchData("/movie/upcoming", { page });
export const fetchMovieDetail = (id) => fetchData(`/movie/${id}`);
export const fetchMovieCredits = (id) => fetchData(`/movie/${id}/credits`);
export const searchMovies = (query, page = 1) => fetchData("/search/movie", { query, page });
