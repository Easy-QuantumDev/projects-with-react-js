
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { movieDetail } from "../services/movieApi";
import { Link } from "react-router";
import { ArrowLeft ,Star } from "lucide-react";
import './movieDetails.css'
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
    <Link to="/" className="details-back">
      <ArrowLeft size={18} />
      Back to movies
    </Link>

    <div className="movie-details-container">
      <div className="details-poster">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
          alt={movie.Title}
        />
      </div>

      <div className="details-content">
        <h1>{movie.Title}</h1>

        <div className="details-meta">
          <span>{movie.Year}</span>
          <span>{movie.Runtime}</span>
          <span>{movie.Rated}</span>
          <span>{movie.Genre}</span>
        </div>

        <div className="details-rating">
          <Star size={25} />
          <strong>{movie.imdbRating}</strong>
          <small>IMDb Rating / 10</small>
        </div>

        <div className="details-section">
          <h2>Overview</h2>
          <p>{movie.Plot}</p>
        </div>

        <div className="details-credits">
          <div className="credit-item">
            <span>Director</span>
            <strong>{movie.Director}</strong>
          </div>

          <div className="credit-item">
            <span>Actors</span>
            <strong>{movie.Actors}</strong>
          </div>

          <div className="credit-item">
            <span>Writer</span>
            <strong>{movie.Writer}</strong>
          </div>

          <div className="credit-item">
            <span>Language</span>
            <strong>{movie.Language}</strong>
          </div>
        </div>
      </div>
    </div>
  </main>
);
  
}

export default MovieDetails;
