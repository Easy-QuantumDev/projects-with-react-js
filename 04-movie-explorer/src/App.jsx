import { searchMovies } from "./services/movieApi";
import { useEffect } from "react";
import MovieCard from "./Components/MovieCard";
import { useState } from "react";
import './app.css'
function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchmovies() {
      try {
        const data = await searchMovies("batman");

        if (data.Response === "True") {
          setMovies(data.Search);
        } else {
          setError(data.Error);
        }
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
    fetchmovies();
  }, []);

  return (
    <>
      {}
      <h1>movie explorer</h1>
      {loading && <p>loading movies ......</p>}
      {error && <h2>{error}</h2>}
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </>
  );
}
export default App;
