import React from "react";
import { useSelector } from "react-redux";
import { IMAGE_BASE } from "../api/tmdb";
import { Link } from "react-router-dom";

export default function SearchResults() {
  const { searchResults } = useSelector((state) => state.movies);

  return (
    <div className="search-results">
      <h2>Search Results</h2>
      <div className="movie-grid">
        {searchResults.map((movie) => (
          <div key={movie.id} className="movie-card">
            <Link to={`/movie/${movie.id}`}>
              <img
                src={IMAGE_BASE + movie.poster_path}
                alt={movie.title}
                className="movie-poster"
              />
              <h3>{movie.title}</h3>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
