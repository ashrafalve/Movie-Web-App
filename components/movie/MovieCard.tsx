'use client';

import { useState } from 'react';
import { Movie } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlay, FaPlus, FaHeart, FaStar, FaFilm } from 'react-icons/fa';
import { useMovieStore } from '@/store/movieStore';

interface MovieCardProps {
  movie: Movie;
  showActions?: boolean;
  size?: 'small' | 'medium' | 'large';
}

export default function MovieCard({ movie, showActions = true, size = 'medium' }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addToWatchlist, removeFromWatchlist, toggleLike, isInWatchlist, isLiked } = useMovieStore();
  
  const inWatchlist = isInWatchlist(movie.id);
  const liked = isLiked(movie.id);

  const sizeClasses = {
    small: 'w-[120px] md:w-[140px]',
    medium: 'w-[150px] md:w-[180px] lg:w-[200px]',
    large: 'w-[180px] md:w-[220px] lg:w-[260px]'
  };

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(movie);
  };

  return (
    <Link href={`/movie/${movie.id}`} className={`flex-shrink-0 ${sizeClasses[size]}`}>
      <div
        className="relative group cursor-pointer rounded-xl overflow-hidden bg-zinc-900 transition-all duration-300 hover:scale-105 hover:z-10 shadow-lg hover:shadow-2xl hover:shadow-black/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Poster Image */}
        <div className="aspect-[2/3] relative">
          <Image
            src={movie.poster_path}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            onError={(e) => {
              // Fallback to placeholder on error
              (e.target as HTMLImageElement).src = '/file.svg';
            }}
          />
          
          {/* Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Rating Badge */}
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-md">
            <FaStar className="text-yellow-500 text-[10px]" />
            <span className="text-white text-xs font-medium">{movie.vote_average.toFixed(1)}</span>
          </div>
          
          {/* Action Buttons */}
          {showActions && (
            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <button
                onClick={handleLikeClick}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                  liked 
                    ? 'bg-red-600 text-white scale-100' 
                    : 'bg-black/60 text-white hover:bg-red-600 hover:scale-110'
                }`}
                title={liked ? 'Remove from liked' : 'Add to liked'}
              >
                <FaHeart className={`text-xs ${liked ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleWatchlistClick}
                className={`w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                  inWatchlist 
                    ? 'bg-red-600 text-white scale-100' 
                    : 'bg-black/60 text-white hover:bg-red-600 hover:scale-110'
                }`}
                title={inWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
              >
                <FaPlus className={`text-xs ${inWatchlist ? 'rotate-45' : ''}`} />
              </button>
            </div>
          )}
          
          {/* Movie Info on Hover */}
          <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <h3 className="text-white font-semibold text-sm truncate mb-1">{movie.title}</h3>
            <div className="flex items-center gap-2 text-zinc-400 text-xs">
              <span>{movie.release_date?.split('-')[0]}</span>
              {movie.runtime && (
                <>
                  <span>•</span>
                  <span>{movie.runtime} min</span>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Play Button Overlay */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform shadow-lg">
              <FaPlay className="text-white text-lg ml-1" />
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
