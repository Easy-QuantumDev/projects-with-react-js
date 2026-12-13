
import { useEffect, useState } from "react";

import { searchMovies } from "./services/movieApi";
import MovieCard from "./Components/MovieCard";
import SearchBar from "./Components/SearchBar";
import Pagination from "./Components/Pagination";
import {Route,Routes} from 'react-dom'
import "./app.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchQuery, setSearchQuery] = useState("batman");

  const totalPages = Math.ceil(totalResults / 10);

  async function handleSearch(query, page = 1) {
    setSearchQuery(query);
    setLoading(true);
    setError("");

    try {
      const data = await searchMovies(query, page);

      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(Number(data.totalResults));
        setCurrentPage(page);
      } else {
        setMovies([]);
        setTotalResults(0);
        setCurrentPage(1);
        setError(data.Error);
      }
    } catch (error) {
      setError("Failed to load movies.");
      setMovies([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    handleSearch("batman");
  }, []);

  function onPageHandler(page) {
    handleSearch(searchQuery, page);
  }
<Routes>
  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <h1>Movie Explorer</h1>

      {loading && <p>Loading movies...</p>}
      {error && <h2>{error}</h2>}

      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPage={totalPages}
          onPageChange={onPageHandler}
        />
      )}
    </>
  );
  </Routes>
}

export default App;
