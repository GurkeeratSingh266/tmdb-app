import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPopular, setPage } from "../features/moviesSlice";
import MovieList from "../components/MovieList";

export default function Home() {
  const dispatch = useDispatch();
  const { list, page, total_pages } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getPopular(page));
  }, [dispatch, page]);

  return (
    <div className="container">
      <h1>Popular Movies</h1>
      <MovieList movies={list} />
      <div>
        <button onClick={() => dispatch(setPage(page - 1))} disabled={page === 1}>Prev</button>
        <span> Page {page} of {total_pages} </span>
        <button onClick={() => dispatch(setPage(page + 1))} disabled={page === total_pages}>Next</button>
      </div>
    </div>
  );
}
