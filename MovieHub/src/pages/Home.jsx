import MovieCard from "../components/MovieCard";
import PageTransition from "../components/PageTransition";
import { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import SkeletonCard from "../components/SkeletonCard";
import { searchMovies, getPopularMovies, getGenres } from "../services/api";
import "../css/Home.css";

function Home() {
  const [sortBy, setSortBy] = useState("default");
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isManualSearch, setIsManualSearch] = useState(false);
  const debounceTimer = useRef(null);

  useEffect(() => {
    const loadPopularMovies = async () => {
      setSearchQuery("");
      setPage(1);
      setSelectedGenre(null);
      setSortBy("default");
      try {
        const [popularData, genreList] = await Promise.all([
          getPopularMovies(),
          getGenres(),
        ]);
        setMovies(popularData.results);
        setTotalPages(popularData.total_pages);
        setGenres(genreList);
      } catch (err) {
        console.log(err);
        setError("Failed to load movies...");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, [location.key]);

  useEffect(() => {
    if (isManualSearch) {
      setIsManualSearch(false);
      return;
    }

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (!searchQuery.trim()) {
      debounceTimer.current = setTimeout(async () => {
        try {
          const popularData = await getPopularMovies();
          setMovies(popularData.results);
          setTotalPages(popularData.total_pages);
          setPage(1);
        } catch (err) {
          console.log(err);
        }
      }, 300);
      return () => clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(async () => {
      try {
        const searchData = await searchMovies(searchQuery);
        setMovies(searchData.results);
        setTotalPages(searchData.total_pages);
        setPage(1);
        setError(null);
      } catch (err) {
        console.log(err);
      }
    }, 500);

    return () => clearTimeout(debounceTimer.current);
  }, [searchQuery]);

  const handleGenreClick = (genreId) => {
    setSelectedGenre(selectedGenre === genreId ? null : genreId);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;

    setIsManualSearch(true);
    setLoading(true);
    setPage(1);
    try {
      const searchData = await searchMovies(searchQuery);
      setMovies(searchData.results);
      setTotalPages(searchData.total_pages);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search for a movie...");
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    const nextPage = page + 1;
    try {
      const data = searchQuery.trim()
        ? await searchMovies(searchQuery, nextPage)
        : await getPopularMovies(nextPage);
      setMovies((prev) => [...prev, ...data.results]);
      setPage(nextPage);
      setTotalPages(data.total_pages);
    } catch (err) {
      console.log(err);
      setError("Failed to load more movies...");
    }
  };

  const handleClear = async () => {
    setSearchQuery("");
    setPage(1);
    try {
      const popularData = await getPopularMovies();
      setMovies(popularData.results);
      setTotalPages(popularData.total_pages);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <PageTransition>
      <div className="home">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search for movies..."
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={handleClear}
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>

        <div className="genre-chips">
          {genres.map((genre) => (
            <button
              key={genre.id}
              className={`genre-chip ${selectedGenre === genre.id ? "active" : ""}`}
              onClick={() => handleGenreClick(genre.id)}
            >
              {genre.name}
            </button>
          ))}
        </div>

        <div className="sort-container">
          <label className="sort-label">Sort by:</label>
          <select
            className="sort-select"
            value={sortBy}
            onChange={handleSortChange}
          >
            <option value="default">Default</option>
            <option value="rating">Rating (High to Low)</option>
            <option value="date">Release Date (Newest)</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="movies-grid">
            {[...Array(12)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <>
            <div className="movies-grid">
              {movies
                .filter((movie) =>
                  selectedGenre
                    ? movie.genre_ids?.includes(selectedGenre)
                    : true,
                )
                .sort((a, b) => {
                  if (sortBy === "rating")
                    return b.vote_average - a.vote_average;
                  if (sortBy === "date")
                    return new Date(b.release_date) - new Date(a.release_date);
                  if (sortBy === "title") return a.title.localeCompare(b.title);
                  return 0;
                })
                .map((movie) => (
                  <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
            {page < totalPages && (
              <div className="load-more-container">
                <button className="load-more-btn" onClick={handleLoadMore}>
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}

export default Home;
