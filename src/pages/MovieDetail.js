import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getMovieDetail, getMovieCredits } from "../features/moviesSlice";
import { IMAGE_BASE } from "../api/tmdb";

export default function MovieDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { movieDetail, movieCredits } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getMovieDetail(id));
    dispatch(getMovieCredits(id));
  }, [dispatch, id]);

  if (!movieDetail) return <p>Loading...</p>;

  return (
    <div className="movie-detail">
      <h1>{movieDetail.title}</h1>
      <img
        src={movieDetail.poster_path ? IMAGE_BASE + movieDetail.poster_path : "/placeholder.png"}
        alt={movieDetail.title}
        style={{ width: "300px", borderRadius: "10px" }}
      />
      <p><strong>Release Date:</strong> {movieDetail.release_date}</p>
      <p><strong>Rating:</strong> {movieDetail.vote_average}/10</p>
      <p>{movieDetail.overview}</p>

      <h2>Cast</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {movieCredits.map((actor) => (
          <div key={actor.id} style={{ textAlign: "center", width: "120px" }}>
            <img
              src={actor.profile_path ? IMAGE_BASE + actor.profile_path : "/placeholder.png"}
              alt={actor.name}
              style={{ width: "100px", borderRadius: "8px" }}
            />
            <p>{actor.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
