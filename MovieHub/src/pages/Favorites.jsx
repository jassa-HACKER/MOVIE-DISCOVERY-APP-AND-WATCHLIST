import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
import PageTransition from "../components/PageTransition";

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites.length > 0) {
    return (
      <PageTransition>
        <div className="favorites">
          <h2>Your Favorites</h2>
          <div className="movies-grid">
            {favorites.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="favorites-empty">
        <h2>No favorites found</h2>
        <p>
          Start by adding your favorite movies to the list and they will appear
          here.
        </p>
      </div>
    </PageTransition>
  );
}

export default Favorites;
