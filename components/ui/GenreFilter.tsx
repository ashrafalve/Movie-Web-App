'use client';

import { Genre } from '@/types';

interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: number | null;
  onSelect: (genreId: number | null) => void;
}

export default function GenreFilter({ genres, selectedGenre, onSelect }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          selectedGenre === null
            ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
            : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700 hover:text-white'
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onSelect(genre.id)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedGenre === genre.id
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-700 hover:text-white'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}
