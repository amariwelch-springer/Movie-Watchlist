import { useState } from "react";

interface AddmovieProps {
  onAddMovie: (title: string) => void;
}

export default function Addmovie({ onAddMovie }: AddmovieProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    const trimmed = title.trim();

    if (!trimmed) {
      setError("Please enter a movie title.");
      return;
    }

    onAddMovie(trimmed);
    setTitle("");
    setError("");
  };

  return (
    <div className="add-movie-section">
      <div className="movie-form">
        <input
          type="text"
          placeholder="Enter movie title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
          aria-label="Movie title"
        />
        <button type="button" onClick={handleAdd}>
          Add Movie
        </button>
      </div>

      {/* && conditional rendering for validation message */}
      {error && <p className="error-text">{error}</p>}
    </div>
  );
}