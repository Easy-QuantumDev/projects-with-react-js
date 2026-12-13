
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { movieDetail } from "../services/movieApi";

function MovieDetails() {
  const { imdbID } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovie() {
      try {
        const data = await movieDetail(imdbID);

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error);
        }
      } catch (error) {
        setError("Failed to load movie details.");
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
  }, [imdbID]);

  if (loading) {
    return <h2>Loading movie details...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!movie) {
    return <h2>Movie not found.</h2>;
  }

  return (
    <main className="movie-details">
      <h1>{movie.Title}</h1>

      <img src={movie.Poster} alt={movie.Title} />

      <p>{movie.Plot}</p>
      <p>Year: {movie.Year}</p>
      <p>Genre: {movie.Genre}</p>
      <p>Director: {movie.Director}</p>
      <p>Actors: {movie.Actors}</p>
      <p>Runtime: {movie.Runtime}</p>
      <p>IMDb Rating: {movie.imdbRating}</p>
    </main>
  );
}

export default MovieDetails;
