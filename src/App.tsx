import { useState } from "react";
import Addmovie from "./components/Addmovie";
import Movielist from "./components/Movielist";

export interface Movie {
  id: string;
  title: string;
  watched: boolean;
}

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([
    { id: "m-1", title: "Inception", watched: true },
    { id: "m-2", title: "Dune: Part Two", watched: false },
  ]);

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
    <main className="app-container">
      <h1>🎬 Movie Watchlist</h1>
      <Addmovie onAddMovie={handleAddMovie} />
      <Movielist
        movies={movies}
        onToggleWatched={handleToggleWatched}
        onRemoveMovie={handleRemoveMovie}
      />
      </main>
  )
}
