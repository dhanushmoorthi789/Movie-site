import { useFavorites } from "../context/FavoritesContext";
import { Link } from "react-router-dom";
import "../styles/Favorites.css";

export default function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites();

  return (
    <div className="fav-container">
      <h2>Favorite Movies</h2>

      {favorites.length === 0 ? (
        <p>No favorites added yet!</p>
      ) : (
        <div className="fav-grid">
          {favorites.map((movie) => (
            <div key={movie.imdbID} className="fav-card">
              <Link to={`/movie/${movie.imdbID}`}>
              <img src={movie.Poster} alt={movie.Title} />
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
              </Link>
              <button onClick={() => removeFromFavorites(movie.imdbID)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
