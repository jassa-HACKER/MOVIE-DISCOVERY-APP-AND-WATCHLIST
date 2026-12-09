import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getMovieDetails,
  getSimilarMovies,
  getMovieTrailers,
} from "../services/api";
import "../css/SkeletonCard.css";
import { useMovieContext } from "../contexts/MovieContext";
import PageTransition from "../components/PageTransition";
import MovieCard from "../components/MovieCard";
import Toast from "../components/Toast";
import "../css/MovieDetails.css";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();

  useEffect(() => {
    const loadMovie = async () => {
      setLoading(true);
      try {
        const [data, similar, videos] = await Promise.all([
          getMovieDetails(id),
          getSimilarMovies(id),
          getMovieTrailers(id),
        ]);
        setMovie(data);
        setSimilarMovies(similar.slice(0, 8));

        const youtubeTrailer = videos.find(
          (v) =>
            v.site === "YouTube" &&
            (v.type === "Trailer" || v.type === "Teaser"),
        );
        setTrailer(youtubeTrailer || null);
      } catch (err) {
        console.log(err);
        setError("Failed to load movie details...");
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading)
    return (
      <PageTransition>
        <div className="movie-details">
          <div className="skeleton-details">
            <div className="skeleton-backdrop skeleton-pulse" />
            <div className="skeleton-details-content">
              <div className="skeleton-details-poster skeleton-pulse" />
              <div className="skeleton-details-info">
                <div className="skeleton-detail-title skeleton-pulse" />
                <div className="skeleton-detail-meta skeleton-pulse" />
                <div className="skeleton-detail-genres skeleton-pulse" />
                <div className="skeleton-detail-overview skeleton-pulse" />
                <div className="skeleton-detail-overview-2 skeleton-pulse" />
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  if (error) return <div className="error-message">{error}</div>;
  if (!movie) return null;

  const favorite = isFavorite(movie.id);

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(movie.id);
      setToast("Removed from favorites");
    } else {
      addToFavorites(movie);
      setToast("Added to favorites!");
    }
  };

  return (
    <PageTransition>
      <div className="movie-details">
        <div
          className="movie-backdrop"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          }}
        >
          <div className="backdrop-overlay" />
          <button
            className="back-btn"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            ← Back
          </button>
        </div>

        <div className="movie-details-content">
          <div className="movie-details-poster">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
            />
          </div>

          <div className="movie-details-info">
            <h1>{movie.title}</h1>

            <div className="movie-meta">
              <span>{movie.release_date?.split("-")[0]}</span>
              <span>•</span>
              <span>{movie.runtime} min</span>
              <span>•</span>
              <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            </div>

            <div className="movie-genres">
              {movie.genres?.map((genre) => (
                <span key={genre.id} className="genre-tag">
                  {genre.name}
                </span>
              ))}
            </div>

            <button
              className="detail-favorite-btn"
              onClick={handleFavoriteClick}
              aria-label={
                favorite ? "Remove from favorites" : "Add to favorites"
              }
            >
              {favorite ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="red"
                  viewBox="0 0 16 16"
                >
                  <path
                    fillRule="evenodd"
                    d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                </svg>
              )}
              {favorite ? "Remove from Favorites" : "Add to Favorites"}
            </button>

            <div className="movie-overview">
              <h3>Overview</h3>
              <p>{movie.overview}</p>
            </div>

            <div className="movie-cast">
              <h3>Top Cast</h3>
              <div className="cast-list">
                {movie.credits?.cast?.slice(0, 6).map((person) => (
                  <div key={person.id} className="cast-member">
                    {person.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                        alt={person.name}
                      />
                    ) : (
                      <div className="no-photo">No Photo</div>
                    )}
                    <p className="cast-name">{person.name}</p>
                    <p className="cast-character">{person.character}</p>
                  </div>
                ))}
              </div>
            </div>

            {trailer && (
              <div className="movie-trailer">
                <h3>Trailer</h3>
                <div className="trailer-container">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    title={trailer.name}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {similarMovies.length > 0 && (
          <div className="similar-movies">
            <h2>Similar Movies</h2>
            <div className="movies-grid">
              {similarMovies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
              ))}
            </div>
          </div>
        )}
      </div>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </PageTransition>
  );
}

export default MovieDetails;
