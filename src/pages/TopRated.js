import React from 'react';
import MovieList from '../components/MovieList';
import Pagination from '../components/Pagination';
import topRatedMovies from '../data/toprated';

export default function TopRated() {
  return (
    <div className="container">
      <h1>Top Rated Movies</h1>
      <MovieList movies={topRatedMovies} />
      <Pagination page={1} total_pages={1} onChange={() => {}} />
    </div>
  );
}
