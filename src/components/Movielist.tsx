import type { Movie } from "../App"

interface MovielistProps {
  movies: Movie[]
  onToggleWatched: (id: string) => void
  onRemoveMovie: (id: string) => void
}

export default function Movielist({
  movies,
  onToggleWatched,
  onRemoveMovie,
}: MovielistProps) {
  return (
    <>
      
      {movies.length === 0 && (
        <p className="py-6 text-center text-sm text-slate-500">
          No movies yet. Add one above to get started!
        </p>
      )}

      <ul className="divide-y divide-slate-200">
        {movies.map((movie) => (
          <li
            key={movie.id}
            className="flex items-center justify-between gap-3 py-3"
          >
            <span
              className={`text-base ${
                movie.watched
                  ? "text-slate-400 line-through"
                  : "font-medium text-slate-900"
              }`}
            >
              {movie.title}{" "}
             
              <small
                className={`ml-1.5 text-xs font-semibold ${
                  movie.watched ? "text-emerald-600" : "text-slate-500"
                }`}
              >
                {movie.watched ? "(Watched)" : "(Unwatched)"}
              </small>
            </span>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => onToggleWatched(movie.id)}
                className="cursor-pointer rounded-md border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-800 transition hover:bg-slate-200"
              >
                {movie.watched ? "Mark Unwatched" : "Mark Watched"}
              </button>
              <button
                type="button"
                onClick={() => onRemoveMovie(movie.id)}
                className="cursor-pointer rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-100"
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