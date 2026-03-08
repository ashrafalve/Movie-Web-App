'use client';

import { useRef } from 'react';
import { Movie } from '@/types';
import MovieCard from './MovieCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!movies.length) return null;

  return (
    <div className="relative group my-12">
      {/* Section Header */}
      <div className="container-custom mb-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white tracking-tight">
            {title}
          </h2>
        </div>
      </div>
      
      {/* Scroll Left Button */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-12 bottom-0 z-10 w-16 bg-gradient-to-r from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center hover:from-black/80"
        aria-label="Scroll left"
      >
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
          <FaChevronLeft className="text-white text-lg" />
        </div>
      </button>
      
      {/* Movies Container */}
      <div
        ref={scrollRef}
        className="container-custom flex gap-4 overflow-x-auto scrollbar-hide py-2 px-4 md:px-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      
      {/* Scroll Right Button */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-12 bottom-0 z-10 w-16 bg-gradient-to-l from-black via-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center hover:from-black/80"
        aria-label="Scroll right"
      >
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
          <FaChevronRight className="text-white text-lg" />
        </div>
      </button>
    </div>
  );
}
