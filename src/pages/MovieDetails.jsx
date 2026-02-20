import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../services/omdbApi";
import Loader from "../components/Loader";
import "../styles/MovieDetails.css";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };

    fetchDetails();
  }, [id]);

  if (!movie) return <Loader />;

  return (
    <div className="details-container">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/250x350?text=No+Poster"
        }
        alt={movie.Title}
      />

      <div className="details-info">
        <h1>{movie.Title}</h1>
        <p><b>Year:</b> {movie.Year}</p>
        <p><b>Rated:</b> {movie.Rated}</p>
        <p><b>Released:</b> {movie.Released}</p>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Director:</b> {movie.Director}</p>
        <p><b>Actors:</b> {movie.Actors}</p>
        <p><b>IMDB Rating:</b> 🌟 {movie.imdbRating}</p>
        <p><b>Awards:</b> {movie.Awards}</p>
        <p><b>Rating:</b> {movie.Ratings && movie.Ratings.length > 0 ? `${movie.Ratings[0].Source} - ${movie.Ratings[0].Value}` : "N/A"}</p>
        <p><b>Plot:</b> {movie.Plot}</p>
      </div>
    </div>
  );
}
