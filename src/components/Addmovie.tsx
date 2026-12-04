import { useState } from "react"


interface AddmovieProps {
  onAddMovie: (title: string) => void
}

export default function Addmovie({ onAddMovie }: AddmovieProps) {
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")

  const handleAdd = () => {
    const trimmed = title.trim()

    if (!trimmed) {
      setError("Please enter a movie title.")
      return;
    }

    onAddMovie(trimmed)
    setTitle("")
    setError("")
  };

  return (
    <div className="mb-4">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter movie title..."
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if (error) setError("")
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAdd();
          }}
          aria-label="Movie title"
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 active:bg-blue-800"
        >
          Add Movie
        </button>
      </div>

     
      {error && (
        <p className="mt-1.5 text-sm font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}