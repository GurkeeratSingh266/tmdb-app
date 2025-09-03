import React from 'react';
import MovieList from '../components/MovieList';
import Pagination from '../components/Pagination';
import upcomingMovies from '../data/upcoming';

export default function Upcoming() {
  return (
    <div className="container">
      <h1>Upcoming Movies</h1>
      <MovieList movies={upcomingMovies} />
      <Pagination page={1} total_pages={1} onChange={() => {}} />
    </div>
  );
}
