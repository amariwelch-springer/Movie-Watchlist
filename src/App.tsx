import { useState } from "react";
import Addmovie from "./components/Addmovie";
import Movielist from "./components/Movielist"

export interface Movie {
  id: string;
  title: string;
  watched: boolean;
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);

  // Bonus: Watched counter
  const watchedCount = movies.filter((movie) => movie.watched).length;

  const handleAddMovie = (title: string) => {
    const newMovie: Movie = {
      id: crypto.randomUUID(),
      title,
      watched: false,
    };
    setMovies((prev) => [...prev, newMovie]);
  };

  const handleToggleWatched = (id: string) => {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  };

  const handleRemoveMovie = (id: string) => {
    setMovies((prev) => prev.filter((movie) => movie.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <main className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          🎬 Movie Watchlist
        </h1>

        
        {movies.length > 0 && (
          <p className="mb-4 text-sm text-slate-600">
            Watched: <strong className="text-slate-900">{watchedCount}</strong>{" "}
            of <strong className="text-slate-900">{movies.length}</strong>
          </p>
        )}

        <Addmovie onAddMovie={handleAddMovie} />

        <Movielist
          movies={movies}
          onToggleWatched={handleToggleWatched}
          onRemoveMovie={handleRemoveMovie}
        />
      </main>
    </div>
  );
}
