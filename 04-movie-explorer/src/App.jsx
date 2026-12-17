
import { useEffect, useState ,useMemo} from "react";
import { Route, Routes } from "react-router";

import "./app.css";

import { searchMovies } from "./services/movieApi";


import MovieCard from "./Components/MovieCard";
import SearchBar from "./Components/SearchBar";
import Pagination from "./Components/Pagination";

import MovieDetails from "./Pages/MovieDetails";

import FilterBar from "./Components/FilterBar";



function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searchQuery, setSearchQuery] = useState("batman");
  const [sortOrder, setSortOrder] = useState("default");
  const totalPages = Math.ceil(totalResults / 10);


  const [filters,setFilters] = useState({
    type:'movie',
    year : '',
  })

  const sortedMovies = useMemo(()=>{
    const sorted = [...movies]
    switch(sortOrder){
      case 'year-desc':
        sorted.sort((a,b)=>parseInt(b.Year,10)-parseInt(a.Year))
        break
        
        case 'year-asc':
        sorted.sort((a,b)=>parseInt(a.Year,10)-parseInt(b.Year))
        break
        case 'title-asc' :
          sorted.sort((a,b)=>a.Title.localeCompare(b.Title))
          break
          
        case 'title-desc' :
          sorted.sort((a,b)=>b.Title.localeCompare(a.Title))
          break

         default:
          break 
    }
return sorted;
  },[movies,sortOrder])
  async function handleSearch(query, page = 1,activeFilters=filters,) {
    setSearchQuery(query);
    setLoading(true);
    setError("");

    try {
      const data = await searchMovies(query, {page,...activeFilters});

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

  function handleFilterChange(name,value){
    const updateFilters = {
      ...filters,
      [name] : value
    }

  
    setFilters(updateFilters)
    handleSearch(searchQuery,1,updateFilters)
    
  }

    function handleResetFilter(){
      
      const defaultFilter = {
        type:'movie',
        year:'',
      };
      setFilters(defaultFilter)
      setSortOrder('default')
      handleSearch(searchQuery,1,defaultFilter)

    }
    
  useEffect(() => {
    handleSearch("batman");
  }, []);



  function onPageHandler(page) {
    handleSearch(searchQuery, page);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <SearchBar onSearch={handleSearch} />
<FilterBar
     filters={filters}
     onFilterChange={handleFilterChange}
      onReset={handleResetFilter}
     SortOrder={sortOrder}
     onSortSearch={setSortOrder}
     />




            <h1>Movie Explorer</h1>

            {loading && <p>Loading movies...</p>}
            {error && <h2>{error}</h2>}

            <div className="movie-grid">
              {sortedMovies.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                />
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
        }
      />

      <Route
        path="/movie/:imdbID"
        element={<MovieDetails />}
      />
    </Routes>
  );
}

export default App;
