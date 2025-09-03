import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPopular, fetchTopRated, fetchUpcoming, fetchMovieDetail, fetchMovieCredits, searchMovies } from "../api/tmdb";

export const getPopular = createAsyncThunk("movies/getPopular", async (page) => {
  return await fetchPopular(page);
});

export const getTopRated = createAsyncThunk("movies/getTopRated", async (page) => {
  return await fetchTopRated(page);
});

export const getUpcoming = createAsyncThunk("movies/getUpcoming", async (page) => {
  return await fetchUpcoming(page);
});

export const getMovieDetail = createAsyncThunk("movies/getMovieDetail", async (id) => {
  return await fetchMovieDetail(id);
});

export const getMovieCredits = createAsyncThunk("movies/getMovieCredits", async (id) => {
  return await fetchMovieCredits(id);
});

export const searchMovieList = createAsyncThunk("movies/searchMovieList", async (query) => {
  return await searchMovies(query);
});

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    list: [],
    page: 1,
    total_pages: 1,
    movieDetail: null,
    movieCredits: [],
    searchQuery: "",
    searchResults: [],
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getPopular.fulfilled, (state, action) => {
        state.list = action.payload.results;
        state.total_pages = action.payload.total_pages;
      })
      .addCase(getMovieDetail.fulfilled, (state, action) => {
        state.movieDetail = action.payload;
      })
      .addCase(getMovieCredits.fulfilled, (state, action) => {
        state.movieCredits = action.payload.cast;
      })
      .addCase(searchMovieList.fulfilled, (state, action) => {
        state.searchResults = action.payload.results;
      });
  },
});

export const { setPage, setSearchQuery } = moviesSlice.actions;
export default moviesSlice.reducer;
