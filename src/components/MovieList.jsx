import MovieCard from "./MovieCard";
import Favorites from "../pages/Favorites";

export default function MovieList({ movies }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}
