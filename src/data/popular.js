import React, { useEffect, useState } from "react";
import { fetchPopular, IMAGE_BASE } from "./tmdb";

const Popular = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchPopular();
      setMovies(data.results || []);
    };
    getMovies();
  }, []);

  return (
    <div style={styles.container}>
      {movies.map((movie) => (
        <div key={movie.id} style={styles.card}>
          {movie.poster_path ? (
            <img
              src={`${IMAGE_BASE}${movie.poster_path}`}
              alt={movie.title}
              style={styles.image}
            />
          ) : (
            <div style={styles.noImage}>No Image</div>
          )}
          <h3 style={styles.title}>{movie.title}</h3>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    width: "200px",
    margin: "10px",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
    borderRadius: "10px",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
  },
  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
  },
  noImage: {
    width: "100%",
    height: "300px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#ccc",
  },
  title: {
    padding: "10px",
  },
};

export default Popular;
