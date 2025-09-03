import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getMovieDetail } from '../features/moviesSlice';
import { IMAGE_BASE } from '../api/tmdb';

export default function MovieDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentMovie, currentCredits } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(getMovieDetail(id));
  }, [dispatch, id]);

  if (!currentMovie) return <div className="loading">Loading...</div>;

  return (
    <div className="detail">
      <div className="detail-top">
        {currentMovie.poster_path && (
          <img src={`${IMAGE_BASE}${currentMovie.poster_path}`} alt={currentMovie.title} />
        )}
        <div className="detail-meta">
          <h2>{currentMovie.title}</h2>
          <p>{currentMovie.tagline}</p>
          <p>{currentMovie.overview}</p>
          <p><strong>Release:</strong> {currentMovie.release_date}</p>
          <p><strong>Rating:</strong> {currentMovie.vote_average}</p>
        </div>
      </div>
      <h3>Cast</h3>
      <div className="cast-grid">
        {currentCredits?.cast?.slice(0, 12).map((c) => (
          <div className="cast-card" key={c.cast_id || c.credit_id}>
            {c.profile_path ? (
              <img src={`${IMAGE_BASE}${c.profile_path}`} alt={c.name} />
            ) : <div className="no-pic">No Image</div>}
            <p>{c.name}</p>
            <p className="role">as {c.character}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
