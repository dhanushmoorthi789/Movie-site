import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import VideoSection from "../components/VideoSection";
import { searchMovies } from "../services/omdbApi";
import useDebounce from "../hooks/useDebounce";
import "../styles/Home.css";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debouncedQuery = useDebounce(query, 600);

  useEffect(() => {
    const fetchMovies = async () => {
      if (!debouncedQuery.trim()) {
        setMovies([]);
        setError("");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const data = await searchMovies(debouncedQuery, page);

        if (data.Response === "True") {
          if (page === 1) {
            setMovies(data.Search);
          } else {
            setMovies((prev) => [...prev, ...data.Search]);
          }
        } else {
          setMovies([]);
          setError(data.Error);
        }
      } catch (err) {
        setError("Something went wrong. Try again!");
      }

      setLoading(false);
    };

    fetchMovies();
  }, [debouncedQuery, page]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery]);

  return (
    <div className="home-container">
      <SearchBar query={query} setQuery={setQuery} />

      {query.trim() === "" && <VideoSection />}

      {error && <ErrorMessage message={error} />}

      {loading && <Loader />}

      {!loading && movies.length > 0 && <MovieList movies={movies} />}

      {!loading && movies.length > 0 && (
        <button className="load-btn" onClick={() => setPage(page + 1)}>
          Load More
        </button>
      )}
    </div>
  );
}
