import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/MovieCard.css";

export default function MovieCard({ movie }) {
  const { addToFavorites } = useFavorites();

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.imdbID}`}>
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/200x300?text=No+Poster"
          }
          alt={movie.Title}
        />
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </Link>

      <button onClick={() => addToFavorites(movie)} className="fav-btn">
        Add Favorite
      </button>
    </div>
  );
}
