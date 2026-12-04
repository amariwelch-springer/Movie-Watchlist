import type { Movie } from "../App";

interface MovielistProps {
  movies: Movie[];
  onToggleWatched: (id: string) => void;
  onRemoveMovie: (id: string) => void;
}

export default function Movielist({
  movies,
  onToggleWatched,
  onRemoveMovie,
}: MovielistProps) {
  return (
    <>
      {/* Bonus: "No movies yet" using && */}
      {movies.length === 0 && (
        <p className="empty-state">
          No movies yet. Add one above to get started!
        </p>
      )}

      <ul className="movie-list">
        {movies.map((movie) => (
          <li
            key={movie.id}
            className={`movie-item ${movie.watched ? "watched" : ""}`}
          >
            <span className="movie-title">
              {movie.title}{" "}
              {/* Ternary operator (? :) */}
              <small className="badge">
                {movie.watched ? "(Watched)" : "(Unwatched)"}
              </small>
            </span>

            <div className="actions">
              <button
                type="button"
                onClick={() => onToggleWatched(movie.id)}
              >
                {movie.watched ? "Mark Unwatched" : "Mark Watched"}
              </button>
              <button
                type="button"
                className="delete-btn"
                onClick={() => onRemoveMovie(movie.id)}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}