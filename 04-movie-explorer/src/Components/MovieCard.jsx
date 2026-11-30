import { Star, Calendar } from "lucide-react";
function MovieCard({movie}){
return (
    <>
    
    <article className="movie-card">
      <div className="movie-poster">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "/placeholder.png"
          }
          alt={movie.Title}
        />
      </div>

      <div className="movie-info">
        <h3>{movie.Title}</h3>

        <div className="movie-meta">
          <span>
            <Calendar size={15} />
            {movie.Year}
          </span>

          <span>
            <Star size={15} />
            {movie.Type}
          </span>
        </div>
      </div>
    </article>
    </>
)
}
export default MovieCard